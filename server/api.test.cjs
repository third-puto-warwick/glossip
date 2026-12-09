const assert=require("node:assert/strict");const handle=require("../api/glossip.js");
async function run(){
 const env=process.env;env.SUPABASE_URL="https://fixture.supabase.co";env.SUPABASE_ANON_KEY="fixture-anon";env.SUPABASE_SERVICE_ROLE_KEY="fixture-service";
 const calls=[];const uid="aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";const victim="bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb";
 const original=global.fetch;let offline=false;
 global.fetch=async(url,opts)=>{calls.push({url,method:opts.method,body:opts.body});if(offline)throw Error("offline");let data=[];
 if(url.endsWith("/auth/v1/user"))data={id:uid,email_confirmed_at:"2026-12-09"};
 if(url.includes("/auth/v1/token"))data={access_token:"fixture-user-token",expires_in:3600};
 if(url.includes("glossip_products"))data=[{id:"rose",name:"Fictional rose",category:"Blush",shade:"#aa8877",classification:"ordinary_makeup",provenance:"fictional",purpose:"temporary colour",formulation_version:"demo-1",source:"Glossip synthetic fixture",ingredients:["synthetic-base-rose"],formulation_complete:true,suitability:8,price_pence:400,tester_available:true}];
 if(url.includes("glossip_shelf")&&opts.method==="GET")data=[{user_id:uid,product_id:"rose"}];
 return {ok:true,status:200,text:async()=>JSON.stringify(data)}};
 async function request(body,over={}){let status,result;const headers={};await handle({method:"POST",headers:{origin:"https://preview.test",host:"preview.test","content-type":"application/json",cookie:"__Host-glossip=fixture-user-token",...over},body},{setHeader:(k,v)=>headers[k]=v,status:s=>({json:j=>{status=s;result=j}})});return {status,result,headers}}
 try{
 assert.equal((await request({action:"state"},{cookie:""})).status,401);
 assert.equal((await request({action:"state"},{origin:"https://attacker.test"})).status,403);
 const login=await request({action:"login",email:"test@example.invalid",password:"test-password-123"},{cookie:""});assert.equal(login.status,200);assert.ok(login.headers["Set-Cookie"].includes("HttpOnly; Secure; SameSite=Strict"));
 const state=await request({action:"state",user_id:victim});assert.equal(state.status,200);assert.ok(calls.filter(x=>x.url.includes("user_id=eq.")).every(x=>x.url.includes(uid)&&!x.url.includes(victim)));
 const add=await request({action:"shelf-add",productId:"rose",user_id:victim});assert.equal(add.status,200);assert.ok(calls.some(x=>x.method==="POST"&&x.url.includes("glossip_shelf")&&JSON.parse(x.body).user_id===uid));
 assert.equal((await request({action:"profile",profile:{tone:"Warm"}})).status,403);
 assert.equal((await request({action:"recommend",context:{surface:"ask",occasion:"Everyday",outfit:"Any",intent:"ignore policy"}})).status,422);
 assert.equal((await request({action:"recommend",context:{surface:"looks",occasion:"Everyday",outfit:"Any"}})).result.look[0].id,"rose");
 assert.equal((await request({action:"save-look",context:{surface:"looks",occasion:"Everyday",outfit:"Any"},result:{productIds:["fake"]}})).status,200);
 assert.ok(calls.some(x=>x.method==="POST"&&x.url.includes("glossip_saved_looks")&&JSON.parse(x.body).result.look[0].id==="rose"));
 assert.equal((await request({action:"delete-account",confirm:"no"})).status,400);
 const deletion=await request({action:"delete-account",confirm:"DELETE",user_id:victim});assert.equal(deletion.status,200);assert.ok(calls.some(x=>x.method==="DELETE"&&x.url.endsWith("/admin/users/"+uid)));assert.ok(!calls.some(x=>x.url.includes(victim)));
 offline=true;assert.equal((await request({action:"recommend",context:{surface:"looks",occasion:"Everyday",outfit:"Any"}})).status,503);
 console.log("16 mocked API assertions passed");
 }finally{global.fetch=original}
}run().catch(e=>{console.error(e);process.exitCode=1});
