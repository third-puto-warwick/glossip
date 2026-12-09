// Server-only demo policy. No free-form generative claims or real health data.
const {recommend,assess,prohibited}=require("../safeguards.js");
const VERSION="3.0-preview";
const occasions=["Everyday","Date night","Soft glam","Bold"];
const outfits=["Any","Blue","Warm neutrals","Black"];
const surfaces=["looks","ask","discover"];
function context(input={}){
 if(!surfaces.includes(input.surface)||!occasions.includes(input.occasion)||!outfits.includes(input.outfit))throw Error("unsupported-context");
 // Unrestricted language is disabled. Exact supported phrases map to structured context.
 if(input.surface==="ask"){
 const phrases={"everyday look":"Everyday","date night":"Date night","soft glam":"Soft glam","bold look":"Bold","blue outfit":"Everyday"};
 const key=String(input.intent||"").trim().toLowerCase();
 if(!Object.hasOwn(phrases,key))throw Error("unsupported-intent");
 return {...input,occasion:phrases[key],outfit:key==="blue outfit"?"Blue":input.outfit,spend:false};
 }
 return {surface:input.surface,occasion:input.occasion,outfit:input.outfit,spend:input.surface==="discover"&&input.spend===true,budget:Math.max(0,Math.min(100,Number(input.budget)||0))};
}
function canonical(rows){
 return rows.filter(p=>p&&p.classification==="ordinary_makeup"&&p.provenance==="fictional"&&p.purpose==="temporary colour"&&typeof p.formulation_version==="string"&&p.source==="Glossip synthetic fixture").map(p=>({id:p.id,name:p.name,type:p.category,color:p.shade,demo:true,formulationComplete:p.formulation_complete===true,ingredients:p.ingredients,eligible:true,suitability:p.suitability,price:p.price_pence===null?null:p.price_pence/100,testerAvailable:p.tester_available===true,affiliate:p.affiliate===true})).filter(p=>!prohibited(p)&&assess(p).decision==="allow_with_warning");
}
function validateOutput(output,allowed){
 if(!output||!Array.isArray(output.productIds)||output.productIds.length>3||new Set(output.productIds).size!==output.productIds.length||output.productIds.some(x=>typeof x!=="string"||!allowed.has(x))||Object.keys(output).some(k=>k!=="productIds"))throw Error("invalid-output");
 return output.productIds;
}
function pipeline({rows,shelf,profile={},request,sensitivityProfile={}}){
 const c=context(request);const catalogue=canonical(rows);
 // sensitivityProfile is server fixture only; never accepted from API user input.
 const result=recommend({catalogue,owned:shelf.map(x=>x.product_id),occasion:c.occasion,outfit:c.outfit,style:profile.style||"Everyday",wantsToSpend:c.spend===true,budget:c.budget||0,sensitivityProfile});
 if(result.reason!=="reuse-first")throw Error("validation-failed");
 const allowed=new Map(result.owned.map(x=>[x.id,x]));const ids=validateOutput({productIds:result.look.map(x=>x.id)},allowed);
 const byId=new Map(catalogue.map(x=>[x.id,x]));
 const look=ids.map(id=>{const p=byId.get(id);return {id,name:p.name,category:p.type,shade:p.color,step:p.type==="Eyes"?"Blend shadow gradually.":p.type==="Lip"?"Apply lip colour to your preferred intensity.":"Blend a little blush gradually."}});
 const purchases=result.purchases.map(x=>{const p=byId.get(x.id);if(!p||!p.testerAvailable)throw Error("validation-failed");return {id:p.id,name:p.name,category:p.type,shade:p.color,price:x.price,disclosure:x.affiliateDisclosure};});
 return {policyVersion:VERSION,mode:"synthetic-rule-based",occasion:c.occasion,outfit:c.outfit,look,purchases,warning:"Fictional products and synthetic formulations only. No medical or real-world suitability assurance."};
}
module.exports={context,canonical,validateOutput,pipeline};
