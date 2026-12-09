/* Glossip V2: transparent, fictional decision logic. */
(function(root){
const colours={Warm:["#b45e43","#d48a70","#93634c","#69755c"],Cool:["#9e496b","#be8ca2","#655a89","#8496aa"],Neutral:["#aa6865","#b98a76","#927d70","#849080"],"Not sure":["#b45e43","#9e496b","#b98a76","#849080"]};
function skin(feel){return ({tight:"Dry",shiny:"Oily",mixed:"Combination",comfortable:"Balanced"})[feel]||"Not sure";}
function candidates(catalogue,ids){return [...new Set(ids)].filter(id=>catalogue.some(p=>p.id===id));}
function compare(id,catalogue,shelf,policy){
 const p=catalogue.find(x=>x.id===id),eligible=x=>x?.eligible===true&&typeof policy?.assess==="function"&&policy.assess(x,{}).decision==="allow_with_warning";
 if(!eligible(p))return {ok:false,message:"Product evidence unavailable. Comparison withheld."};
 const rgb=h=>/^#[0-9a-f]{6}$/i.test(h)?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):null;
 const distance=(a,b)=>{const x=rgb(a),y=rgb(b);return x&&y?Math.hypot(...x.map((v,i)=>v-y[i])):Infinity;};
 const matches=catalogue.filter(x=>shelf.includes(x.id)&&x.type===p.type&&eligible(x)).map(x=>({product:x,distance:distance(x.color,p.color)})).sort((a,b)=>a.distance-b.distance);
 const owned=shelf.includes(p.id),similar=matches.filter(x=>x.distance<=45);return {ok:true,product:p,owned,similar,alternatives:matches,verdict:owned?"Already on your shelf":similar.length?"Potential shade overlap":"No close swatch match found",message:owned?"Try the product you already own.":similar.length?"Try the owned alternative first. Similar fictional swatches do not establish equivalent formulation or finish.":"A different colour is not proof of need. Explore only if it serves your preferences and budget."};
}
root.GlossipV2={colours,skin,candidates,compare};if(typeof module!=="undefined")module.exports=root.GlossipV2;
})(typeof globalThis!=="undefined"?globalThis:this);