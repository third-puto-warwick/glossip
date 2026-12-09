// Account UI: session cookie is HttpOnly; no authenticated profile or shelf in localStorage.
let privateMode=false, privateState=null, privatePage="home", privateResult=null, privateNotice="", privateOccasion="Everyday", privateOutfit="Any", privateSpend=false, privateBudget=10, privateIntent="", privateBusy=false, privateVersion=0;
const apiCall=async(action,fields={})=>{const r=await fetch("/api/glossip",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({action,...fields})});const j=await r.json();if(!r.ok)throw Object.assign(Error(j.error||"Request failed"),{status:r.status});return j};
const pEsc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pBtn=(action,label,id="",cls="secondary")=>'<button class="'+cls+' full" data-private="'+action+'" data-id="'+pEsc(id)+'">'+pEsc(label)+'</button>';
const pChips=(action,values,selected)=>'<div class="chips">'+values.map(x=>'<button class="'+(x===selected?"active":"")+'" data-private="'+action+'" data-id="'+pEsc(x)+'">'+pEsc(x)+'</button>').join("")+'</div>';
const pContext=(surface=privatePage)=>({surface,occasion:privateOccasion,outfit:privateOutfit,spend:privateSpend,budget:privateBudget,intent:privateIntent});
const pView=()=>document.getElementById("view");
const pCard=(p,action,id)=>'<div class="card product"><span class="swatch" style="background:'+pEsc(p.color||p.shade||"#ddc8b9")+'"></span><div><strong>'+pEsc(p.name)+'</strong><div class="muted">'+pEsc(p.type||p.category||"Fictional product")+'</div></div>'+(action?pBtn(action,action==="add"?"Add":"Remove",id):"")+'</div>';
function accountScreen(){
 privateVersion++;privateMode=true;privateState=null;privateResult=null;privatePage="auth";privateNotice="";
 document.querySelector(".nav").hidden=true;renderPrivate();
}
function leavePrivate(){privateVersion++;privateMode=false;privateState=null;privateResult=null;privateNotice="";privateOccasion="Everyday";privateOutfit="Any";privateSpend=false;privateBudget=10;privateIntent="";privateBusy=false;page="home";draw();pView().scrollTop=0}
function renderPrivate(){
 const el=pView();document.querySelector(".nav").hidden=privatePage==="auth";
 document.querySelectorAll(".nav button").forEach(b=>{b.classList.toggle("active",b.dataset.page===privatePage);b.setAttribute("aria-current",b.dataset.page===privatePage?"page":"false")});
 let h='<div class="demo">Private account preview · fictional products only</div>';
 if(privatePage==="auth"){h+='<h1>Your Glossip account</h1><p>Use a test email and a unique password. Do not enter sensitive health information or upload personal photos.</p><div class="card"><label for="p-email">Email</label><input id="p-email" type="email" class="field" autocomplete="email"><label for="p-password">Password (12+ characters)</label><input id="p-password" type="password" class="field" autocomplete="current-password">'+pBtn("login","Sign in","","primary")+pBtn("signup","Create an account")+'</div>'+pBtn("guest","Continue as guest");}
 else if(!privateState){h+='<p role="status">Loading your private account…</p>'}
 else{
 const s=privateState,owned=new Set(s.shelf.map(x=>x.product_id)),profile=s.profile||{};
 if(privatePage==="home")h+='<div class="hero"><h1>Come as you are.</h1><p>Your private shelf and saved looks.</p></div><div class="grid"><button class="tile" data-private="nav" data-id="looks">Gloss me up</button><button class="tile" data-private="nav" data-id="shelf">My Shelf</button><button class="tile" data-private="nav" data-id="discover">Shop smarter</button><button class="tile" data-private="nav" data-id="me">Profile</button></div><div class="card"><strong>Ask Glossip</strong><p class="muted">Guided demo only. Supported prompts: everyday look, date night, soft glam, bold look, blue outfit.</p>'+pChips("ask",["everyday look","date night","soft glam","bold look","blue outfit"],privateIntent)+'</div>';
 if(privatePage==="shelf")h+='<h1>My shelf</h1><p class="muted">Private inventory · '+owned.size+' products</p>'+catalogue.filter(p=>owned.has(p.id)).map(p=>pCard(p,"remove",p.id)).join("")+'<h2>Add a fictional product</h2>'+catalogue.filter(p=>!owned.has(p.id)).map(p=>pCard(p,"add",p.id)).join("");
 if(privatePage==="looks"||privatePage==="ask"||privatePage==="discover"){
 const discover=privatePage==="discover";h+='<h1>'+(discover?"Shop smarter":"Gloss me up")+'</h1><p>Start with what you own.</p>';
 if(!discover)h+='<strong>Occasion</strong>'+pChips("occasion",["Everyday","Date night","Soft glam","Bold"],privateOccasion)+'<strong>Outfit colour</strong>'+pChips("outfit",["Any","Blue","Warm neutrals","Black"],privateOutfit);
 else h+=pBtn("spend",privateSpend?"Stop exploring purchases":"Explore optional testers")+(privateSpend?'<label for="p-budget">Tester budget (£)</label><input id="p-budget" class="field" type="number" min="0" max="100" value="'+privateBudget+'">':"");
 h+=pBtn("recommend","Generate validated demo","","primary");
 if(privateResult){h+='<div class="hero"><h2>'+pEsc(privateResult.occasion)+' look</h2><p>'+pEsc(privateResult.warning)+'</p></div>';h+=privateResult.look.map(p=>pCard(p)+ '<p class="muted">'+pEsc(p.step)+'</p>').join("");if(!privateResult.look.length)h+='<p>No eligible owned products. Add fictional products to your shelf.</p>';
 if(!discover&&privateResult.look.length)h+=pBtn("save","Save this look","","primary");if(discover)h+=privateResult.purchases.map(p=>pCard(p)+'<p class="muted">Fictional tester £'+pEsc(p.price)+' · '+pEsc(p.disclosure||"No affiliate relationship in this demo.")+'</p>').join("");
 }
 }
 if(privatePage==="me"){
 h+='<h1>Profile & privacy</h1><p>Optional preferences require permission. Real allergy data and photo processing are disabled.</p><div class="card"><strong>Optional preference storage</strong>'+pBtn("consent",s.consent?"Withdraw and erase preferences":"Allow optional preferences",s.consent?"false":"true")+'</div>';
 if(s.consent)h+='<div class="card"><strong>Undertone</strong>'+pChips("tone",["Warm","Neutral","Cool","Not sure"],profile.tone||"Not sure")+'<strong>Style</strong>'+pChips("style",["Everyday","Soft glam","Bold"],profile.style||"Everyday")+'</div>';
 h+='<h2>Saved looks</h2>'+s.looks.map(l=>'<div class="card"><strong>'+pEsc(l.result?.occasion||"Saved look")+'</strong><p class="muted">'+pEsc((l.result?.look||[]).map(x=>x.name).join(", "))+'</p>'+pBtn("remove-look","Delete saved look",l.id)+'</div>').join("")+pBtn("export","Export my data")+pBtn("logout","Sign out")+pBtn("delete-account","Delete account and app data");
 }
 }
 if(privateNotice)h+='<div class="status" role="status">'+pEsc(privateNotice)+'</div>';
 el.innerHTML=h;applyIcons();if(privateBusy)el.querySelectorAll("button").forEach(b=>b.disabled=true);
}
async function privateAction(action,id){
 if(privateBusy)return;const version=privateVersion;privateNotice="";privateBusy=true;const active=()=>version===privateVersion;
 try{
 if(action==="guest"){leavePrivate();return}
 if(action==="login"||action==="signup"){
 const email=document.getElementById("p-email").value,password=document.getElementById("p-password").value;
 const t=await apiCall(action,{email,password});if(!active())return;
 if(t.signedIn){privateState=await apiCall("state");privatePage="home"}else privateNotice=t.message;
 }else if(action==="nav"){privatePage=id;privateResult=null;pView().scrollTop=0}
 else if(action==="ask"){privateIntent=id;privatePage="ask";privateResult=await apiCall("recommend",{context:pContext("ask")});privateOccasion=privateResult.occasion;privateOutfit=privateResult.outfit}
 else if(action==="add"||action==="remove"){privateState=await apiCall("shelf-"+action,{productId:id});privateResult=null}
 else if(action==="occasion"){privateOccasion=id;privateResult=null;if(privatePage==="ask")privatePage="looks"}
 else if(action==="outfit"){privateOutfit=id;privateResult=null;if(privatePage==="ask")privatePage="looks"}
 else if(action==="spend"){privateSpend=!privateSpend;privateResult=null}
 else if(action==="recommend"){if(privatePage==="discover"&&privateSpend){const input=document.getElementById("p-budget");privateBudget=Math.max(0,Math.min(100,Number(input?.value)||0))}privateResult=await apiCall("recommend",{context:pContext()})}
 else if(action==="save"){privateState=await apiCall("save-look",{context:pContext()});privateNotice="Saved privately."}
 else if(action==="consent"){privateState=await apiCall("consent",{granted:id==="true"});privateResult=null}
 else if(action==="tone"||action==="style"){privateState=await apiCall("profile",{profile:{[action]:id}});privateResult=null}
 else if(action==="remove-look"){privateState=await apiCall("remove-look",{id})}
 else if(action==="export"){const data=await apiCall("export");const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="glossip-my-data.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 else if(action==="logout"){await apiCall("logout");leavePrivate();return}
 else if(action==="delete-account"){if(confirm("Permanently delete your account and all stored app data?")){await apiCall("delete-account",{confirm:"DELETE"});leavePrivate();return}}
 }catch(e){if(!active())return;if(e.status===401&&privatePage!=="auth"){privateState=null;privateResult=null;privatePage="auth"}privateNotice=e.message||"Backend unavailable. No recommendation shown.";privateResult=null}
 finally{if(active()){privateBusy=false;renderPrivate()}}
}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.private==="account"){e.preventDefault();e.stopImmediatePropagation();accountScreen();return}if(!privateMode)return;if(b.dataset.private||b.dataset.page){e.preventDefault();e.stopImmediatePropagation();privateAction(b.dataset.private||"nav",b.dataset.id||b.dataset.page)}},true);
async function restorePrivate(){const version=privateVersion;try{const s=await apiCall("state");if(version!==privateVersion)return;privateMode=true;privateState=s;privatePage="home";renderPrivate()}catch{/* No private account session; guest remains separate. */}}
