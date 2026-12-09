// Run only against a disposable Supabase project and two pre-confirmed test users.
const assert=require("node:assert/strict");
const {SUPABASE_URL:url,SUPABASE_ANON_KEY:key,TEST_EMAIL_A,TEST_PASSWORD_A,TEST_EMAIL_B,TEST_PASSWORD_B}=process.env;
if(process.env.ALLOW_DISPOSABLE_DB_TESTS!=="yes"||!url||!key||!TEST_EMAIL_A||!TEST_PASSWORD_A||!TEST_EMAIL_B||!TEST_PASSWORD_B)throw Error("Disposable project and two confirmed test accounts required");
async function req(path,token,method="GET",body,prefer){
 const r=await fetch(url+path,{method,headers:{apikey:key,Authorization:"Bearer "+token,"Content-Type":"application/json",...(prefer?{Prefer:prefer}:{})},body:body===undefined?undefined:JSON.stringify(body)});const raw=await r.text();return {status:r.status,ok:r.ok,data:raw?JSON.parse(raw):null};
}
async function login(email,password){const r=await req("/auth/v1/token?grant_type=password",key,"POST",{email,password});assert.ok(r.ok);return r.data}
async function run(){
 const a=await login(TEST_EMAIL_A,TEST_PASSWORD_A),b=await login(TEST_EMAIL_B,TEST_PASSWORD_B);assert.notEqual(a.user.id,b.user.id);
 const root="/rest/v1/",mine="?user_id=eq."+a.user.id;
 // Own shelf persistence, including a newly issued token.
 const add=await req(root+"glossip_shelf?on_conflict=user_id,product_id",a.access_token,"POST",{user_id:a.user.id,product_id:"rose"},"resolution=ignore-duplicates,return=minimal");assert.ok(add.ok);
 const again=await login(TEST_EMAIL_A,TEST_PASSWORD_A);const own=await req(root+"glossip_shelf"+mine,again.access_token);assert.ok(own.data.some(x=>x.product_id==="rose"));
 for(const t of ["glossip_shelf","glossip_profiles","glossip_saved_looks","glossip_consent"]){const cross=await req(root+t+mine,b.access_token);assert.ok(cross.ok);assert.equal(cross.data.length,0)}
 const write=await req(root+"glossip_shelf",b.access_token,"POST",{user_id:a.user.id,product_id:"berry"});assert.equal(write.ok,false);
 const productWrite=await req(root+"glossip_products?id=eq.rose",a.access_token,"PATCH",{classification:"ordinary_makeup",suitability:100});assert.equal(productWrite.ok,false);
 const fakeLook=await req(root+"glossip_saved_looks",a.access_token,"POST",{user_id:a.user.id,result:{look:[{id:"fake"}]}});assert.equal(fakeLook.ok,false);
 const consent=(granted)=>req(root+"glossip_consent?on_conflict=user_id,purpose",a.access_token,"POST",{user_id:a.user.id,purpose:"optional_preferences",granted},"resolution=merge-duplicates,return=minimal");
 assert.ok((await consent(false)).ok);
 const denied=await req(root+"glossip_profiles?on_conflict=user_id",a.access_token,"POST",{user_id:a.user.id,tone:"Warm"},"resolution=merge-duplicates,return=minimal");assert.equal(denied.ok,false);
 assert.ok((await consent(true)).ok);
 assert.ok((await req(root+"glossip_profiles?on_conflict=user_id",a.access_token,"POST",{user_id:a.user.id,tone:"Warm"},"resolution=merge-duplicates,return=minimal")).ok);
 assert.ok((await consent(false)).ok);
 const erased=await req(root+"glossip_profiles"+mine,a.access_token);assert.equal(erased.data.length,0);
 console.log("Disposable live authentication, persistence, direct RLS and consent checks passed");
}
run().catch(e=>{console.error(e);process.exitCode=1});
