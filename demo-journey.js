/* Shared app UI is the only source of screen rendering. Demo drives its existing controls. */
(function(root){
const actions=[
 {title:"Discover Glossip",phase:"Welcome",description:"Open the same app and choose to use makeup you already own.",run:d=>{if(d.querySelector('[data-action="onboard-next"]')){click(d,'[data-action="onboard-next"]');click(d,'[data-action="goal"][data-id="Use what I own"]');click(d,'[data-action="onboard-next"]');}else page(d,"me");}},
 {title:"Personalise",phase:"Discover Me",description:"Choose warm undertone, then finish onboarding and select soft glam.",run:d=>{if(d.querySelector('[data-action="onboard-next"]')){click(d,'[data-action="tone"][data-id="Warm"]');click(d,'[data-action="onboard-next"]');click(d,'[data-action="onboard-next"]');}page(d,"me");click(d,'[data-action="tone"][data-id="Warm"]');click(d,'[data-action="style"][data-id="Soft glam"]');}},
 {title:"Build My Shelf",phase:"My Shelf",description:"Add a peach blush and berry tint to the editable fictional collection.",run:d=>{page(d,"shelf");for(const id of ["peach","berry"]){const s='[data-action="add"][data-id="'+id+'"]';if(d.querySelector(s))click(d,s);} }},
 {title:"Show the outfit",phase:"SEE",description:"Choose the royal-blue dress sample and an owned-products-only dinner request.",run:d=>{page(d,"looks");click(d,'[data-action="agent-example"]');}},
 {title:"Create an owned-product look",phase:"THINK → SHOW",description:"Run the real guided selection and policy checks; inspect the visual chart and product IDs.",run:d=>{click(d,'[data-action="agent-run"]');if(!d.querySelector('[data-action="agent-save"]'))throw Error("Look not generated. Review your inputs.");}},
 {title:"Refine the look",phase:"LEARN",description:"Ask for a more natural five-minute look. The selected products and chart adapt.",run:d=>{click(d,'[data-action="agent-refine-preset"][data-id="I only have five minutes"]');if(!d.querySelector('[data-action="agent-save"]'))throw Error("Refinement not generated.");}},
 {title:"Save the result",phase:"LEARN",description:"Save the actual selected products and constraints to this demo session.",run:d=>click(d,'[data-action="agent-save"]')},
 {title:"Reopen saved looks",phase:"Discover Me",description:"Inspect the saved look, including its actual product records.",run:d=>{page(d,"me");const saved=d.querySelector('[data-action="agent-delete"]');if(!saved)throw Error("No saved look record available.");saved.scrollIntoView({block:"center"});}},
 {title:"Shop smarter",phase:"Optional discovery",description:"Show that buying is optional. Explicitly opt in to compare only category gaps within budget.",run:d=>{page(d,"discover");click(d,'[data-action="spend"]');}},
 {title:"Return to reuse",phase:"Outcome",description:"Turn off shopping and return to the owned-product experience.",run:d=>{click(d,'[data-action="spend"]');page(d,"looks");}}
];
function click(d,s){const el=d.querySelector(s);if(!el||el.disabled)throw Error("Control unavailable: "+s);el.click();return el;}
function page(d,p){click(d,'.nav [data-page="'+p+'"]');}
root.GlossipJourney=actions;if(typeof module!=="undefined")module.exports=actions;
})(typeof globalThis!=="undefined"?globalThis:this);