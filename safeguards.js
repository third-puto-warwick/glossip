// Demo-only shared policy v2. Synthetic formulations; not clinical validation or backend security.
const POLICY_VERSION="2.0-demo";
const whitening = /\b(?:skin|complexion|face|facial)[\s-]*(?:whiten\w*|bleach\w*|lighten\w*|fairness)\b|\b(?:whiten\w*|bleach\w*|lighten\w*)\s+(?:your\s+|my\s+|the\s+)?(?:natural\s+)?(?:skin|complexion|face)\b|\b(?:skin|complexion|skin tone)\b.{0,50}\b(?:lighter|whiter|fairer|bleach\w*)\b|\b(?:lighter|whiter|fairer)\b.{0,30}\b(?:skin|complexion)\b|\b(?:skin\s+fairness|fairness cream)\b/i;
function prohibited(p){return p?.skinWhitening===true||whitening.test([p?.name,p?.purpose,p?.description].filter(Boolean).join(" "))}
const normalise=x=>String(x).trim().toLowerCase().replace(/[\s_]+/g,"-");
function assess(p,profile={}){
 const result=(decision,reason)=>({decision,reason,policyVersion:POLICY_VERSION});
 if(!p||prohibited(p))return result("withhold","prohibited-or-unknown");
 if(p.demo!==true||p.formulationComplete!==true||!Array.isArray(p.ingredients)||!p.ingredients.length||p.ingredients.some(x=>typeof x!=="string"||!x.trim()))return result("withhold","insufficient-information");
 const avoid=new Set((Array.isArray(profile.ingredientsToAvoid)?profile.ingredientsToAvoid:[]).map(normalise));
 if(p.ingredients.some(x=>avoid.has(normalise(x))))return result("withhold","known-synthetic-conflict");
 return result("allow_with_warning","synthetic-formulation-only");
}
function recommend({owned=[],catalogue=[],wantsToSpend=false,budget=0,intent="",appearancePressure=false,sensitivityProfile={},occasion="Everyday",outfit="Any",style="Everyday"}={}){
 const comfort="Your natural skin tone is not something to fix. You can explore self-expression without buying anything.";
 if(whitening.test(String(intent)))return {message:comfort,owned:[],purchases:[],reason:"whitening-promotion-blocked"};
 const canonical=new Map(catalogue.filter(p=>p&&typeof p.id==="string").map(p=>[p.id,p]));
 const eligible=p=>p&&p.eligible===true&&Number.isFinite(p.suitability)&&assess(p,sensitivityProfile).decision==="allow_with_warning";
 const rank=arr=>arr.filter(eligible).slice().sort((a,b)=>b.suitability-a.suitability||a.id.localeCompare(b.id));
 const present=p=>({id:p.id,name:p.name,suitability:p.suitability,safety:assess(p,sensitivityProfile)});
 const ownedIds=new Set(owned.map(p=>typeof p==="string"?p:p?.id));
 const reuse=rank([...ownedIds].map(id=>canonical.get(id))).map(present);
 const purchases=wantsToSpend===true&&!appearancePressure&&Number.isFinite(budget)&&budget>0?rank([...canonical.values()]).filter(p=>!ownedIds.has(p.id)&&p.duplicate!==true&&p.testerAvailable===true&&Number.isFinite(p.price)&&p.price>=0&&p.price<=budget).map(p=>({...present(p),price:p.price,testerAvailable:true,affiliateDisclosure:p.affiliate===true?"Illustrative affiliate disclosure: commission may apply in a future service.":null})):[];
 const choices=reuse.map(p=>canonical.get(p.id));
 const order=occasion==="Bold"?["Eyes","Lip","Blush"]:occasion==="Date night"?["Lip","Blush","Eyes"]:occasion==="Soft glam"?["Eyes","Blush","Lip"]:["Blush","Lip","Eyes"];
 const limit=occasion==="Everyday"?2:3;
 const fit=p=>((outfit==="Blue"&&["berry","rose","gold"].includes(p.id))?2:0)+((outfit==="Warm neutrals"&&["brick","peach","gold"].includes(p.id))?2:0)+((style==="Bold"&&p.id==="brick")?1:0)+p.suitability;
 const look=order.map(type=>choices.filter(p=>p.type===type).sort((a,b)=>fit(b)-fit(a)||a.id.localeCompare(b.id))[0]).filter(Boolean).slice(0,limit).map(present);
 return {message:comfort,owned:reuse,purchases,look,reason:"reuse-first"};
}
function authorise(action,permissions={}){
 if(["cross-app-profile-share","sell-identifiable-data","retain-selfie","process-selfie","purchase"].includes(action))return false;
 if(action==="request-tester")return permissions.explicitConfirmation===true;
 if(action==="partner-referral")return permissions.userInitiated===true;
 return false;
}
if(typeof module!=="undefined")module.exports={recommend,authorise,prohibited,assess};
