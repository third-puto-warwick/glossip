const {pipeline}=require("../server/policy.cjs");
const cookie="__Host-glossip";
const failure=(status)=>Object.assign(Error("request-failed"),{status});
const profileFields={tone:["Warm","Neutral","Cool","Not sure"],skin:["Dry","Oily","Combination","Balanced","Not sure"],style:["Everyday","Soft glam","Bold"],goal:["Explore looks","Use what I own","Find what suits me","Shop more intentionally"],outfit:["Any","Blue","Warm neutrals","Black"]};
function clear(res){res.setHeader("Set-Cookie",cookie+"=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0")}
function session(res,t){if(typeof t.access_token!=="string"||!Number.isFinite(t.expires_in))throw failure(503);res.setHeader("Set-Cookie",cookie+"="+encodeURIComponent(t.access_token)+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+Math.min(3600,Math.floor(t.expires_in)))}
function config(){const {SUPABASE_URL,SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY}=process.env;if(!SUPABASE_URL||!SUPABASE_ANON_KEY||!SUPABASE_SERVICE_ROLE_KEY)throw failure(503);if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(SUPABASE_URL))throw failure(503);return {url:SUPABASE_URL.replace(/\/$/,""),anon:SUPABASE_ANON_KEY,service:SUPABASE_SERVICE_ROLE_KEY}}
async function upstream(c,path,{method="GET",token=c.anon,key=c.anon,body,prefer}={}){
 let r;try{r=await fetch(c.url+path,{method,headers:{apikey:key,Authorization:"Bearer "+token,"Content-Type":"application/json",...(prefer?{Prefer:prefer}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(10000),redirect:"error"})}catch{throw failure(503)}
 if(!r.ok)throw failure(r.status===401||r.status===403?401:r.status===429?429:r.status===400||r.status===409?400:503);
 if(r.status===204)return null;const txt=await r.text();return txt?JSON.parse(txt):null;
}
const tables=["glossip_profiles","glossip_shelf","glossip_saved_looks","glossip_consent"];
const userId=uid=>encodeURIComponent(uid);
async function handle(req,res){
 res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
 const send=(status,data)=>res.status(status).json(data);
 try{
 if(req.method!=="POST")return send(405,{error:"POST required"});
 const origin=req.headers.origin;const host=req.headers.host;
 if(!origin||!host||origin!=="https://"+host||!String(req.headers["content-type"]||"").startsWith("application/json"))return send(403,{error:"Same-origin JSON required"});
 if(Number(req.headers["content-length"]||0)>16384)return send(413,{error:"Request too large"});
 const b=typeof req.body==="string"?JSON.parse(req.body):req.body;
 if(!b||typeof b!=="object"||Array.isArray(b)||JSON.stringify(b).length>16384)return send(400,{error:"Invalid request"});
 const c=config();
 if(b.action==="signup"||b.action==="login"){
 if(typeof b.email!=="string"||b.email.length>254||typeof b.password!=="string"||b.password.length<12||b.password.length>128)return send(400,{error:"Email and password of 12–128 characters required"});
 const path=b.action==="signup"?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
 const t=await upstream(c,path,{method:"POST",body:{email:b.email,password:b.password}});
 if(t?.access_token)session(res,t);
 return send(200,{signedIn:!!t?.access_token,message:t?.access_token?"Signed in":"Check your email to confirm registration, then sign in."});
 }
 const token=decodeURIComponent(String(req.headers.cookie||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(cookie+"="))?.slice(cookie.length+1)||"");
 if(!token)return send(401,{error:"Sign in required"});
 const user=await upstream(c,"/auth/v1/user",{token});if(!user?.id||!user.email_confirmed_at)throw failure(401);
 const uid=user.id;const rest=(table,query="",opts={})=>upstream(c,"/rest/v1/"+table+query,{token,...opts});
 const own="?user_id=eq."+userId(uid);
 const list=async()=>{const [profiles,shelf,looks,consent]=await Promise.all(tables.map(t=>rest(t,own)));return {profile:profiles[0]||null,shelf,looks,consent:consent[0]?.granted===true}};
 if(b.action==="logout"){await upstream(c,"/auth/v1/logout?scope=local",{token,method:"POST"});clear(res);return send(200,{ok:true})}
 if(b.action==="state"||b.action==="export")return send(200,await list());
 if(b.action==="consent"){
 if(typeof b.granted!=="boolean")throw failure(400);
 if(!b.granted)await rest("glossip_profiles",own,{method:"DELETE"});
 await rest("glossip_consent","?on_conflict=user_id,purpose",{method:"POST",body:{user_id:uid,purpose:"optional_preferences",granted:b.granted,updated_at:new Date().toISOString()},prefer:"resolution=merge-duplicates,return=minimal"});
 return send(200,await list());
 }
 if(b.action==="profile"){
 const state=await list();if(!state.consent)throw failure(403);
 const fields={};for(const [k,values] of Object.entries(profileFields)){if(b.profile?.[k]!==undefined){if(!values.includes(b.profile[k]))throw failure(400);fields[k]=b.profile[k]}}
 if(typeof b.profile?.onboarded==="boolean")fields.onboarded=b.profile.onboarded;
 await rest("glossip_profiles","?on_conflict=user_id",{method:"POST",body:{user_id:uid,...fields},prefer:"resolution=merge-duplicates,return=minimal"});return send(200,await list());
 }
 if(b.action==="shelf-add"||b.action==="shelf-remove"){
 if(typeof b.productId!=="string"||!/^[a-z0-9-]{1,50}$/.test(b.productId))throw failure(400);
 const rows=await rest("glossip_products","?id=eq."+encodeURIComponent(b.productId));
 if(!rows.length)throw failure(400);
 if(b.action==="shelf-add")await rest("glossip_shelf","?on_conflict=user_id,product_id",{method:"POST",body:{user_id:uid,product_id:b.productId},prefer:"resolution=ignore-duplicates,return=minimal"});
 else await rest("glossip_shelf",own+"&product_id=eq."+encodeURIComponent(b.productId),{method:"DELETE"});
 return send(200,await list());
 }
 if(b.action==="recommend"||b.action==="save-look"){
 const [rows,state]=await Promise.all([rest("glossip_products"),list()]);
 let result;try{result=pipeline({rows,shelf:state.shelf,profile:state.consent?state.profile||{}:{},request:b.context||{}})}catch{return send(422,{error:"Unsupported or unvalidated request. Try a guided makeup choice."})}
 if(b.action==="recommend")return send(200,result);
 if(!result.look.length||b.context?.surface==="discover")throw failure(400);
 await upstream(c,"/rest/v1/glossip_saved_looks",{method:"POST",key:c.service,token:c.service,body:{user_id:uid,result},prefer:"return=minimal"});
 return send(200,await list());
 }
 if(b.action==="remove-look"){
 if(typeof b.id!=="string"||!/^[0-9a-f-]{36}$/i.test(b.id))throw failure(400);
 await rest("glossip_saved_looks",own+"&id=eq."+encodeURIComponent(b.id),{method:"DELETE"});return send(200,await list());
 }
 if(b.action==="delete-account"){
 if(b.confirm!=="DELETE")throw failure(400);
 // Authentication-derived identity only; cascade removes all app-owned rows.
 await upstream(c,"/auth/v1/admin/users/"+userId(uid),{method:"DELETE",key:c.service,token:c.service,body:{should_soft_delete:false}});clear(res);return send(200,{ok:true});
 }
 return send(400,{error:"Unsupported action"});
 }catch(e){const status=e.status||503;if(status===401)clear(res);return send(status,{error:status===401?"Sign in required or credentials rejected":status===400?"Invalid request":status===429?"Too many requests":status===503?"Backend unavailable or not configured":"Request withheld"})}
}
module.exports=handle;
