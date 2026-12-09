/* Guided visual decision agent: synthetic records only, no live AI. */
(function(root){
const tidy=x=>String(x||"").trim().slice(0,500);
function run(i,p){
 const activity=[],step=(label,status="completed")=>activity.push({label,status}),fail=message=>({ok:false,message,activity,products:[],purchases:[]});
 const prompt=tidy(i.prompt),refinement=tidy(i.refinement),intent=prompt+" "+refinement;
 if(typeof p?.recommend!=="function"||typeof p?.assess!=="function")return fail("Policy unavailable. Recommendation withheld.");
 if(/\b(whiten(?:ing)?|bleach(?:ing)?|fairness)\b/i.test(intent)||p.recommend({intent}).reason==="whitening-promotion-blocked"){step("Prohibited request withheld","blocked");return fail("Glossip does not promote skin whitening.");}
 const catalogue=i.catalogue||[],ids=i.shelf||[],map=new Map(catalogue.map(x=>[x.id,x]));
 if(ids.some(id=>!map.has(id)))return fail("Unknown product ID. Review your demo shelf.");
 if(i.imagePending)return fail("Confirm your outfit colour before continuing. No live image interpretation is connected.");
 if(!prompt&&!i.hasContext&&!refinement)return fail("Choose an outfit or describe your desired makeup look.");
 if(prompt&&!i.hasContext&&!/\b(makeup|look|lipstick|lip|blush|shadow|outfit|dress|dinner|date|glam|natural|beauty|shelf|own|wear|style|mascara|gloss|colour|color|make|shimmer|minutes|blue|green|black|ivory|buy|purchase|shop)\b/i.test(prompt))return fail("Try asking about makeup, your outfit or your shelf.");
 let outfit=["Blue","Green","Warm neutrals","Black","Any"].includes(i.outfit)?i.outfit:"Any";
 let occasion=["Everyday","Date night","Soft glam","Bold"].includes(i.occasion)?i.occasion:"Everyday";
 const match=prompt.match(/\b(blue|emerald|green|black|beige|ivory|cream|brown)\b/i);
 if(match&&outfit==="Any"){const c=match[1].toLowerCase();outfit=c==="blue"?"Blue":c==="black"?"Black":["emerald","green"].includes(c)?"Green":"Warm neutrals";}
 if(/\b(dinner|date night)\b/i.test(prompt)&&occasion==="Everyday")occasion="Date night";
 step("Read your confirmed outfit and occasion");
 const tone=tidy(i.profile?.tone)||"Not sure",style=tidy(i.profile?.style)||"Everyday";
 step("Retrieved your selected preferences");
 const owned=[...new Set(ids)].map(id=>map.get(id));step("Retrieved your current shelf");
 const safe=x=>x.eligible===true&&p.assess(x,{ingredientsToAvoid:i.ingredientsToAvoid||[]}).decision==="allow_with_warning";
 const eligible=owned.filter(safe);step("Checked synthetic product eligibility");
 const prev=i.previous||{},change=refinement||prompt;
 let natural=prev.natural??(style==="Everyday"&&occasion==="Everyday"),noShimmer=prev.noShimmer??false,timeLimit=prev.timeLimit??null,warmer=prev.warmer??false,otherBlush=prev.otherBlush??false;
 if(/\b(natural|minimal|subtle|five minutes|5 minutes)\b/i.test(change))natural=true;
 if(/\b(dramatic|bold|glam)\b/i.test(change)&&!/\b(less|not|no)\s+(dramatic|bold|glam)\b/i.test(change))natural=false;
 if(/\b(no|avoid|without)\s+shimmer\b/i.test(change))noShimmer=true;
 if(/\b(allow|add|with)\s+shimmer\b/i.test(change)&&!/\bwithout\s+shimmer\b/i.test(change))noShimmer=false;
 if(/\bwarmer\b/i.test(change))warmer=true;
 if(/\bother blush\b/i.test(change))otherBlush=true;
 const minutes=change.match(/\b(\d{1,2}|five|ten)\s*minutes?\b/i);
 if(minutes){timeLimit=minutes[1].toLowerCase()==="five"?5:minutes[1].toLowerCase()==="ten"?10:Math.max(1,Number(minutes[1]));if(timeLimit<=5)natural=true;}
 const guidance={Blue:"Peach and terracotta can contrast with blue; rose can soften the palette.",Green:"Rose and neutral brown can complement green.","Warm neutrals":"Warm peach and brick can echo neutral clothing.",Black:"A restrained rose or brick accent can contrast with black.",Any:"Build a balanced lip and cheek palette using the confirmed preferences."}[outfit];
 step("Applied local colour-combination guidance");
 const rank=x=>{let s=x.suitability||0;if(x.type==="Lip"){if(natural&&x.id==="berry")s+=8;if((warmer||(!natural&&outfit==="Blue")||outfit==="Warm neutrals"||tone==="Warm")&&x.id==="brick")s+=6;if(outfit==="Green"&&x.id==="berry")s+=7;}if(x.type==="Blush"){if((outfit==="Blue"||outfit==="Warm neutrals"||tone==="Warm")&&x.id==="peach")s+=5;if(outfit==="Green"&&x.id==="rose")s+=5;if(otherBlush&&x.id!==prev.blushId)s+=20;}return s;};
 const allowed=eligible.filter(x=>!noShimmer||!["Eyes","Highlight"].includes(x.type)||x.finish==="matte");
 const types=natural?["Lip","Blush","Mascara","Eyes"]:["Lip","Blush","Eyes","Mascara","Highlight","Gloss"];
 const cap=timeLimit!==null?Math.max(1,Math.floor(timeLimit/2)):natural?3:5;
 const products=types.map(t=>allowed.filter(x=>x.type===t).sort((a,b)=>rank(b)-rank(a)||a.id.localeCompare(b.id))[0]).filter(Boolean).slice(0,cap);
 if(!products.length){step("No eligible combination","blocked");return fail("No eligible products remain. Review your fictional shelf.");}
 step("Selected an owned-product combination");
 if(products.some(x=>!ids.includes(x.id)||!safe(map.get(x.id))))return fail("Final validation failed. Look withheld.");
 step("Validated selected product IDs");
 const name=outfit==="Blue"?(natural?"Blue Hour":"Cobalt Warmth"):outfit==="Green"?(natural?"Soft Botanical":"Emerald Edit"):outfit==="Warm neutrals"?"Warm Neutrals":outfit==="Black"?"After Hours":natural?"Everyday Softness":"Shelf Signature";
 const steps=products.map(x=>({id:x.id,text:x.type==="Lip"?(natural?"Apply a sheer layer; blot to soften.":"Apply an even layer and build intensity."):x.type==="Blush"?"Blend a small amount across the cheeks.":x.type==="Eyes"?"Blend a small amount over the lid.":x.type==="Mascara"?"Apply one light coat.":x.type==="Highlight"?"Tap a little onto the high points.":"Apply a light layer."}));
 return {ok:true,mode:"guided",outfit,occasion,tone,style,name,products,purchases:[],constraints:{natural,noShimmer,timeLimit,warmer,otherBlush,blushId:products.find(x=>x.type==="Blush")?.id},activity,guidance,minutes:Math.max(1,Math.min(timeLimit??99,products.length*2+(natural?0:2))),steps};
}
function gap({catalogue=[],shelf=[],budget=0,explicit=false},p){if(!explicit||typeof p?.recommend!=="function")return [];const owned=catalogue.filter(x=>shelf.includes(x.id)),categories=new Set(owned.map(x=>x.type));return (p.recommend({owned,catalogue,wantsToSpend:true,budget}).purchases||[]).filter(x=>!categories.has(catalogue.find(y=>y.id===x.id)?.type));}
root.GlossipAgent={run,gap};if(typeof module!=="undefined")module.exports=root.GlossipAgent;
})(typeof globalThis!=="undefined"?globalThis:this);