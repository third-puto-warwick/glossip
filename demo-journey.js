(function(root){
const a=(action,id)=>({click:'[data-action="'+action+'"]'+(id?'[data-id="'+id+'"]':'')});
const p=page=>({click:'.nav [data-page="'+page+'"]'});
const wait=(selector,timeout=9000)=>({wait:selector,timeout});
const scenes=[{name:"Uncertainty",image:"uncertainty",alt:"Beauty explorer at her makeup desk"},{name:"Discover Me",image:"warm-drape",alt:"Colour exploration"},{name:"My Shelf",image:"capture",alt:"Makeup capture"},{name:"Organise",image:"organised",alt:"Organised collection"},{name:"Gloss Me Up",image:"look",alt:"Makeup look"},{name:"Shop Smart",image:"compare",alt:"Considering a purchase"}];
const steps=[
{scene:0,title:"What suits me?",description:"The gloss wand guides the same onboarding that you can explore yourself.",actions:[a("onboard-next"),a("goal","Find what suits me")]},
{scene:1,title:"Take a photo of my face",description:"Open the sample camera, frame the face and tap the shutter. No real camera is used in the guided demo.",actions:[a("onboard-next"),a("v2-upload-menu","face"),a("v2-open-sample-camera","face"),a("v2-capture-sample","face")]},
{scene:1,title:"Explore my colours",description:"Compare two colour families and confirm a preferred direction; not an undertone diagnosis.",actions:[a("v2-drape","Cool"),a("v2-drape","Warm"),a("v2-confirm-colour")]},
{scene:1,title:"Understand my skin",description:"Observe skin feel and sensitivity, then save the self-reported profile.",actions:[a("v2-skin-feel","mixed"),a("v2-sensitive","unknown"),a("v2-confirm-skin")]},
{scene:2,title:"Photograph my makeup",description:"Use the same upload entry to simulate framing and photographing the collection.",actions:[a("onboard-next"),a("v2-upload-menu","shelf"),a("v2-open-sample-camera","shelf"),a("v2-capture-sample","shelf")]},
{scene:2,title:"Glossip identifies the candidates",description:"The guided recognition engine processes the sample, matches catalogue IDs and prepares editable candidates. This is a simulation.",actions:[a("v2-scan"),wait("#scan-candidates")]},
{scene:3,title:"Review and correct the inventory",description:"Check the suggested products and deselect the incorrect berry tint. The agent cannot add anything without confirmation.",actions:[a("v2-toggle-candidate","berry")]},
{scene:3,title:"Confirm my collection",description:"Explicitly confirm the remaining candidates, finish onboarding and view the organised shelf.",actions:[a("v2-confirm-shelf"),a("onboard-next"),p("shelf"),wait("#organised-shelf")]},
{scene:4,title:"Create a new look",description:"Choose Soft Glam. Glossip retrieves preferences and confirmed makeup and selects an owned combination.",actions:[p("looks"),a("agent-suggest","Create a soft glam look using my shelf"),a("agent-run"),wait('[data-action="agent-save"]')]},
{scene:4,title:"Make it simpler",description:"Ask for five-minute makeup and see the updated combination.",actions:[a("agent-refine-preset","I only have five minutes"),wait('[data-action="agent-save"]')]},
{scene:4,title:"Save my look",description:"Save the selected products for later.",actions:[a("agent-save")]},
{scene:5,title:"Do I need this lipstick?",description:"Compare a new shade with the confirmed shelf and identify potential overlap.",actions:[p("discover"),a("v2-compare-id","brick2"),a("v2-compare"),wait("#compare-result")]},
{scene:5,title:"Reuse before buying",description:"Return to an owned-product look. No purchase is a successful outcome.",actions:[a("v2-reuse"),a("agent-run"),wait('[data-action="agent-save"]')]}
];
const ownedSteps=[
{scene:0,title:"Use what I own",description:"Choose the photo-led goal: make more of my existing collection.",actions:[a("onboard-next"),a("goal","Use what I own")]},
{scene:2,title:"Start with my shelf",description:"Continue past optional profile questions, then photograph the collection.",actions:[a("onboard-next"),a("onboard-next"),a("v2-upload-menu","shelf"),a("v2-open-sample-camera","shelf"),a("v2-capture-sample","shelf")]},
{scene:2,title:"Identify my makeup",description:"The sample engine prepares suggested products.",actions:[a("v2-scan"),wait("#scan-candidates")]},
{scene:3,title:"Confirm what I own",description:"Remove the wrong candidate, confirm the rest and see the organised shelf.",actions:[a("v2-toggle-candidate","berry"),a("v2-confirm-shelf"),a("onboard-next"),p("shelf"),wait("#organised-shelf")]},
{scene:4,title:"Rediscover my makeup",description:"Select Use what I own from the visual menu. Glossip combines only owned products.",actions:[p("home"),a("owned-first"),a("agent-suggest","Help me use what I already own"),a("agent-run"),wait('[data-action="agent-save"]')]},
{scene:4,title:"A different look, same shelf",description:"Switch to Soft Glam and see a different combination without shopping.",actions:[a("agent-suggest","Create a soft glam look using my shelf"),a("agent-run"),wait('[data-action="agent-save"]')]},
{scene:4,title:"Only five minutes",description:"Refine for a faster routine and save it.",actions:[a("agent-refine-preset","I only have five minutes"),wait('[data-action="agent-save"]'),a("agent-save")]},
{scene:5,title:"No extra purchase",description:"Compare a similar lipstick and choose to reuse instead.",actions:[p("discover"),a("v2-compare-id","brick2"),a("v2-compare"),wait("#compare-result"),a("v2-reuse"),a("agent-run"),wait('[data-action="agent-save"]')]}
];
root.GlossipJourneys={full:steps,owned:ownedSteps};root.GlossipJourney=steps;root.GlossipScenes=scenes;if(typeof module!=="undefined")module.exports={steps,ownedSteps,scenes};
})(typeof globalThis!=="undefined"?globalThis:this);