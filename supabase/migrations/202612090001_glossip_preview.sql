-- Preview-only migration. No real sensitive health data or photos.
begin;
create table public.glossip_products (
 id text primary key, name text not null, category text not null check(category in ('Lip','Eyes','Blush')),
 shade text not null, purpose text not null, classification text not null check(classification in ('ordinary_makeup','whitening','uncertain')),
 provenance text not null check(provenance in ('verified','partially_verified','unverified','user_entered','fictional')),
 formulation_version text not null, ingredients text[], formulation_complete boolean not null default false,
 source text not null, verified_at timestamptz, suitability integer not null check(suitability between 0 and 100),
 tester_available boolean not null default false, price_pence integer check(price_pence>=0),
 affiliate boolean not null default false
);
create table public.glossip_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
 tone text not null default 'Not sure' check(tone in ('Warm','Neutral','Cool','Not sure')),
 skin text not null default 'Not sure' check(skin in ('Dry','Oily','Combination','Balanced','Not sure')),
 style text not null default 'Everyday' check(style in ('Everyday','Soft glam','Bold')),
 goal text not null default 'Explore looks' check(goal in ('Explore looks','Use what I own','Find what suits me','Shop more intentionally')),
 outfit text not null default 'Any' check(outfit in ('Any','Blue','Warm neutrals','Black')),
 onboarded boolean not null default false
);
create table public.glossip_shelf (
 user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
 product_id text not null references public.glossip_products(id),
 created_at timestamptz not null default now(), primary key(user_id,product_id)
);
create table public.glossip_saved_looks (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 result jsonb not null, created_at timestamptz not null default now()
);
create table public.glossip_consent (
 user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
 purpose text not null check(purpose in ('optional_preferences')),
 granted boolean not null, updated_at timestamptz not null default now(), primary key(user_id,purpose)
);
alter table public.glossip_products enable row level security;
alter table public.glossip_profiles enable row level security;
alter table public.glossip_shelf enable row level security;
alter table public.glossip_saved_looks enable row level security;
alter table public.glossip_consent enable row level security;
revoke all on public.glossip_products,public.glossip_profiles,public.glossip_shelf,public.glossip_saved_looks,public.glossip_consent from public,anon,authenticated;
grant select on public.glossip_products to authenticated;
create policy products_demo_read on public.glossip_products for select to authenticated using (provenance='fictional' and classification='ordinary_makeup');
grant select,insert,update,delete on public.glossip_profiles,public.glossip_shelf,public.glossip_consent to authenticated;
grant select,delete on public.glossip_saved_looks to authenticated;
grant all on public.glossip_products,public.glossip_profiles,public.glossip_shelf,public.glossip_saved_looks,public.glossip_consent to service_role;
create policy own_profile_read on public.glossip_profiles for select to authenticated using ((select auth.uid())=user_id);
create policy own_profile_delete on public.glossip_profiles for delete to authenticated using ((select auth.uid())=user_id);
create policy own_profile_insert on public.glossip_profiles for insert to authenticated with check ((select auth.uid())=user_id and exists(select 1 from public.glossip_consent c where c.user_id=(select auth.uid()) and c.purpose='optional_preferences' and c.granted));
create policy own_profile_update on public.glossip_profiles for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id and exists(select 1 from public.glossip_consent c where c.user_id=(select auth.uid()) and c.purpose='optional_preferences' and c.granted));
create policy own_shelf on public.glossip_shelf for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy own_consent on public.glossip_consent for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy own_look_read on public.glossip_saved_looks for select to authenticated using ((select auth.uid())=user_id);
create policy own_look_delete on public.glossip_saved_looks for delete to authenticated using ((select auth.uid())=user_id);
insert into public.glossip_products(id,name,category,shade,purpose,classification,provenance,formulation_version,ingredients,formulation_complete,source,suitability,tester_available,price_pence,affiliate) values
('rose','Rose cream blush','Blush','#bc6879','temporary colour','ordinary_makeup','fictional','demo-1',array['synthetic-base-rose','synthetic-pigment-rose'],true,'Glossip synthetic fixture',8,true,600,false),
('brick','Brick satin lipstick','Lip','#9d4838','temporary colour','ordinary_makeup','fictional','demo-1',array['synthetic-base-brick','synthetic-pigment-brick'],true,'Glossip synthetic fixture',9,true,500,true),
('gold','Soft bronze shadow','Eyes','#a78055','temporary colour','ordinary_makeup','fictional','demo-1',array['synthetic-base-gold','synthetic-pigment-gold'],true,'Glossip synthetic fixture',8,true,400,false),
('berry','Sheer berry tint','Lip','#8e4768','temporary colour','ordinary_makeup','fictional','demo-1',array['synthetic-base-berry','synthetic-pigment-berry'],true,'Glossip synthetic fixture',7,true,500,false),
('peach','Peach powder blush','Blush','#e49b7d','temporary colour','ordinary_makeup','fictional','demo-1',array['synthetic-base-peach','synthetic-pigment-peach'],true,'Glossip synthetic fixture',6,true,300,false);
-- Withdrawal removes stored optional preferences even for a direct authenticated REST request.
create function public.glossip_erase_preferences() returns trigger language plpgsql security invoker set search_path='' as $
begin
 if TG_OP='DELETE' then delete from public.glossip_profiles where user_id=old.user_id; return old; end if;
 if not new.granted then delete from public.glossip_profiles where user_id=new.user_id; end if;
 return new;
end; $;
revoke all on function public.glossip_erase_preferences() from public,anon;
create trigger glossip_consent_withdraw after insert or update or delete on public.glossip_consent for each row execute function public.glossip_erase_preferences();
commit;
