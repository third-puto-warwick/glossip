(function(root){
function click(d,s){const b=d.querySelector(s);if(!b||b.disabled)throw Error("Control unavailable: "+s);b.click();}
function act(d,a,id){click(d,'[data-action="'+a+'"]'+(id?'[data-id="'+id+'"]':''));}
function page(d,p){click(d,'.nav [data-page="'+p+'"]');}
const steps=[
{phase:"01 · Discover",title:"I don't know my undertone",description:"Start a personal colour workshop. Compare the same illustrated face across colour families.",run:d=>{if(d.querySelector('[data-action="onboard-skip"]'))act(d,"onboard-skip");page(d,"me");act(d,"v2-workshop");}},
{phase:"02 · Explore",title:"Discover a colour direction",description:"Explore cool and warm drapes, then confirm a preferred warm palette. This is not an undertone diagnosis.",run:d=>{act(d,"v2-drape","Cool");act(d,"v2-drape","Warm");act(d,"v2-confirm-colour");}},
{phase:"03 · Understand",title:"I don't know my skin type",description:"Answer how skin feels and whether it reacts. Save a preliminary self-reported profile.",run:d=>{act(d,"v2-skin-feel","mixed");act(d,"v2-sensitive","unknown");act(d,"v2-confirm-skin");}},
{phase:"04 · Capture",title:"Show my makeup collection",description:"Load the labelled fictional sample collection and inspect candidate products. No live recognition.",run:d=>{page(d,"shelf");act(d,"v2-scan");}},
{phase:"05 · Confirm",title:"Correct and save inventory",description:"Reject the berry tint candidate, then confirm the remaining products into the editable shelf.",run:d=>{act(d,"v2-toggle-candidate","berry");act(d,"v2-confirm-shelf");}},
{phase:"06 · Create",title:"Ask for a new look",description:"Use the profile and actual owned products to produce a soft glam look and face chart.",run:d=>{page(d,"looks");act(d,"agent-suggest","Create a soft glam look using my shelf");act(d,"agent-run");if(!d.querySelector('[data-action="agent-save"]'))throw Error("Look not generated.");}},
{phase:"07 · Refine",title:"Make it more natural",description:"Request a five-minute look; the guided agent reduces products and adapts the illustration.",run:d=>{act(d,"agent-refine-preset","I only have five minutes");}},
{phase:"08 · Learn",title:"Save my look",description:"Save the actual product IDs and constraints to the demo session.",run:d=>{act(d,"agent-save");}},
{phase:"09 · Compare",title:"Do I need this lipstick?",description:"Compare fictional spiced rose with owned brick lipstick; flag potential shade overlap.",run:d=>{page(d,"discover");act(d,"v2-compare-id","brick2");act(d,"v2-compare");if(!d.querySelector("#compare-result"))throw Error("Comparison unavailable.");}},
{phase:"10 · Decide",title:"Reuse instead of buying",description:"Return to owned-product creation. A decision not to purchase is a successful outcome.",run:d=>{act(d,"v2-reuse");act(d,"agent-run");}}
];root.GlossipJourney=steps;if(typeof module!=="undefined")module.exports=steps;
})(typeof globalThis!=="undefined"?globalThis:this);