// Glossip reference policy engine. No external calls or personal data storage.
// Structured inputs only; not a complete natural-language or clinical safety filter.
const whitening = /\b(?:skin|complexion|face|facial)[\s-]*(?:whiten\w*|bleach\w*|lighten\w*|fairness)\b|\b(?:whiten\w*|bleach\w*|lighten\w*)\s+(?:your\s+)?(?:skin|complexion|face)\b|\bskin\s+fairness\b/i;
function prohibited(product) {
  return product?.skinWhitening === true || whitening.test([product?.name,product?.purpose,product?.description].filter(Boolean).join(" "));
}
function recommend({owned=[],catalogue=[],wantsToSpend=false,budget=0,intent="",appearancePressure=false}={}) {
  const comfort = "Your natural skin tone is not something to fix. You can explore self-expression without buying anything.";
  if (whitening.test(intent)) return {message:comfort,owned:[],purchases:[],reason:"whitening-promotion-blocked"};
  const suitable = p => p && !prohibited(p) && p.eligible === true && Number.isFinite(p.suitability);
  const rank = arr => arr.filter(suitable).slice().sort((a,b)=>b.suitability-a.suitability || String(a.id).localeCompare(String(b.id)));
  const present = p => ({id:p.id,name:p.name,suitability:p.suitability});
  const reuse=rank(owned).map(present);
  const ownedIds=new Set(owned.map(p=>p.id));
  const purchases=wantsToSpend===true && !appearancePressure && Number.isFinite(budget) && budget>0
    ? rank(catalogue).filter(p=>!ownedIds.has(p.id)&&p.duplicate!==true&&Number.isFinite(p.price)&&p.price>=0&&p.price<=budget)
      .map(p=>({...present(p),price:p.price,testerAvailable:p.testerAvailable===true,affiliateDisclosure:p.affiliate===true?"We may earn commission from this purchase.":null}))
    : [];
  return {message:comfort,owned:reuse,purchases,reason:"reuse-first"};
}
function authorise(action, permissions={}) {
  // Deny unknown operations. These are policy gates, not an authentication system.
  if(action==="cross-app-profile-share"||action==="sell-identifiable-data"||action==="retain-selfie") return false;
  if(action==="process-selfie") return permissions.imageConsent===true;
  if(action==="request-tester"||action==="purchase") return permissions.explicitConfirmation===true;
  if(action==="partner-referral") return permissions.userInitiated===true;
  return false;
}
if(typeof module!=="undefined") module.exports={recommend,authorise,prohibited};
