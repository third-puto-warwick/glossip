/* Fictional Shop Smart decision and receipt model. No network, payment or fulfilment. */
(function(root){
const currency=n=>'£'+Number(n).toFixed(2);
function decision({catalogue=[],shelf=[],confirmed=false,id,receipts=[]},policy){
 const result=root.GlossipV2.compare(id,catalogue,shelf,policy);
 if(!result.ok)return {...result,kind:'withheld'};
 if(!confirmed)return {...result,kind:'unconfirmed'};
 const category=result.product.type;
 const covered=catalogue.some(x=>shelf.includes(x.id)&&x.type===category);
 const previouslyRequested=receipts.some(x=>x.category===category);
 return {...result,kind:result.owned||result.similar.length?'duplicate':covered?'covered':previouslyRequested?'requested':'gap',category};
}
function options(input,policy){
 const d=decision(input,policy);
 if(d.kind!=='gap'||input.explicit!==true||!Number.isFinite(input.budget)||input.budget<=0)return [];
 return root.GlossipAgent.gap({catalogue:input.catalogue,shelf:input.shelf,budget:input.budget,explicit:true},policy)
 .filter(x=>input.catalogue.find(p=>p.id===x.id)?.type===d.category&& !input.receipts?.some(r=>r.productId===x.id));
}
function receipt(input,policy,authorise,when=new Date()){
 if(input.confirmedPurchase!==true||typeof authorise!=='function'||!authorise('request-tester',{explicitConfirmation:true}))return null;
 const chosen=options(input,policy).find(x=>x.id===input.testerId);
 if(!chosen)return null;
 const product=input.catalogue.find(x=>x.id===chosen.id);
 return {id:'SIM-'+String((input.receipts||[]).length+1).padStart(3,'0'),productId:chosen.id,productName:product.name,category:product.type,price:chosen.price,budget:input.budget,createdAt:when.toISOString(),simulated:true};
}
root.GlossipShop={decision,options,receipt,currency};if(typeof module!=='undefined')module.exports=root.GlossipShop;
})(typeof globalThis!=='undefined'?globalThis:this);
