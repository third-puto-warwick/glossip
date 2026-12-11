# 💋 Glossip.
*Wear your Gloss and Gossip!*

**Person-first · Culture-aware · Brand-neutral**

Glossip is a proposed personal beauty intelligence platform for regular makeup users. It helps people discover what suits them, create new looks with their existing makeup collection and confidently explore new products. Glossip is a technology solution provider, not a cosmetics manufacturer or retailer.

[About Glossip — group source of truth](about.html) | [App prototype](app.html) | [GitHub Pages settings](https://github.com/third-puto-warwick/glossip/settings/pages)

> **Status:** Working concept from the Agentic AI Sprint, 9 December 2026. Customer hypotheses, partnerships, integrations and commercial arrangements are not yet validated. The About page is our group source of truth; a separate interactive fictional-data app demo is available. Visual direction follows the supplied mood board, adapted for approachability.

## 1. First customer and JTBD

**The everyday beauty explorer:** regular makeup users who already own products, know their basic routine, want to experiment and may be uncertain what suits them, what to combine or what to buy next.

> When I wear makeup or consider buying something new, help me discover what suits me and make the most of what I own, so I can confidently express myself.

| Job | Value |
|---|---|
| Functional | Understand which looks and products suit individual preferences |
| Utilisation | Mix and match existing products; rediscover underused makeup |
| Financial | Avoid redundant purchases; try smaller samples first |
| Emotional | Feel understood without fear of judgement |
| Social | Express personal and cultural identity |

**North Star:** Better beauty decisions, not more beauty purchases.

Original workshop backbone: personalisation, product comparison, virtual try-on and mix-and-match utilisation.

## 2. Business Model Canvas

| Building block | Glossip |
|---|---|
| Customer segments | Regular makeup users first; brands and retailers as commercial customers; professionals and creators as partners |
| Value propositions | Personalised looks, inventory utilisation, comparison, confident tester-first discovery |
| Channels | Mobile-first platform, social media, creators, professionals and brand partners |
| Customer relationships | Low-effort personal companion, progressive discovery, optional feedback and annual Wrapped |
| Revenue streams | Primary: affiliate commission; later: funded tester campaigns, aggregated market insights and disclosed sponsorship |
| Key resources | Customer, skin-tone, product, recommendation and inventory data; professional knowledge; secure infrastructure |
| Key activities | Integrate data, personalise, compare, connect products to consumers, manage partners and learn from outcomes |
| Key partners | Beauty brands, retailers, makeup artists, influencers, AI providers, assessment providers and fulfilment partners |
| Cost structure | AI usage, infrastructure, catalogue access, expert fees, creator acquisition, security and operations |

### Circular model

Understand the individual → Recommend looks and products → Experience through reuse or testers → Capture confirmed feedback → Create partner value and earn eligible commission → Improve the experience.

### Who pays whom?

- **Retailers and brands → Glossip:** commission on eligible referred purchases. Potentially pay for relevant tester campaigns or privacy-protected aggregate market intelligence.
- **Glossip → Professionals and creators:** pay for verified expertise, licensed content or distribution when appropriate; optional future consultation revenue-sharing.
- **Glossip → Technology providers:** API, catalogue, hosting and other service costs.
- **Users → Retailers:** buy directly from partner businesses if they choose. Proposed free core Glossip experience; optional samples.

Glossip does not manufacture products, directly sell cosmetics or fulfil samples itself. Partner availability, logistics, commission rates and consent requirements need validation.

Commercial test: total eligible purchase value × commission rate (or eligible traffic × conversion × average eligible purchase value × commission rate) plus other revenue must exceed operating costs. No rates or forecasts are claimed.

## 3. Every app is four layers

### 01 — Data: What does it remember after the user closes the tab?

| Data | Contents |
|---|---|
| Customer | Preferences, routines, budget, optional self-described cultural context |
| Skin tone | Tone, undertone, skin type and colour compatibility; unknown values allowed |
| Product | Brand, shade, finish, ingredients, price, availability |
| Makeup inventory | Confirmed owned products and usage |
| Recommendation | Past suggestions, rationale, saves, accept/reject decisions and tester outcomes |
| Makeup artist | Attributed professional techniques, credentials, sources, affiliations |

Collect progressively. Distinguish confirmed facts, expert knowledge and AI inferences. Never assume cultural preferences from ethnicity or nationality.

### 02 — Logic: What rules act on data and what do they decide?

Combine relevant customer, skin-tone, inventory, product, professional and historical recommendation information. Interpret natural requests, retrieve relevant evidence, compare, assess suitability, explain options and learn from confirmed feedback.

- Recommend suitable owned products first.
- Identify genuine collection gaps and complementary products.
- Recommend small testers when useful.
- If skin information is unknown, offer optional external assessments or skip.
- Include non-partner products; commission never influences suitability ranking.
- Communicate uncertainty and alternatives; no purchases or orders without confirmation.
- Capture simple feedback without judgement.

**Protection:** collect minimum necessary data; obtain appropriate permissions; secure storage, encryption, authentication, access controls and server-side API keys; do not retain facial images by default; allow correction and deletion. No identifiable profile sales or model training without explicit opt-in. Only appropriately aggregated, privacy-protected brand insights; evaluate re-identification risks.

### 03 — Interface: What does the user see and what can they do?

- My Shelf: snap, scan, search and confirm products.
- Gloss Me Up: recommend looks from owned products.
- Discover Me: optional visual discovery and linked assessments.
- Ask Glossip: natural language, optional photos and voice.
- Compare / Try Something New: cross-brand comparisons and tester suggestions.
- Pro Tips: contextual professional advice.
- Wrapped: celebrate recorded creativity, utilisation and discovery at year-end.

Mobile-first, clean, visual and icon-led with readable labels. One primary decision at a time, no long compulsory questionnaire, no assumed beauty knowledge, no attractiveness scores or shaming, always allow uncertainty and skip. Visual identity follows the supplied warm-neutral mood board.

### 04 — Connections: What does it reach outside itself to fetch or send?

| Connection | Fetch / send |
|---|---|
| OpenAI API | Retrieve reasoning and intent interpretation; send only minimum relevant context, not personal ChatGPT account access |
| Existing assessments | Link out to suitable skin-type and undertone tests; users optionally confirm results |
| Product catalogues/barcodes | Retrieve cross-brand product details via search or barcode queries |
| Professionals | Obtain attributed guidance and consented consultation requests |
| Retailers and brands | Fetch prices, availability and samples; send referral links and confirmed tester requests |
| Virtual try-on | Optional consented image processing and previews |
| Secure backend | Authorised profile, inventory and feedback updates |

All are proposed connections, not live integrations.

## 4. Differentiation and trust

Glossip leverages general-purpose AI rather than building a foundation model. The proposed value is the structured beauty shelf, person-first data, specialised decision logic, professional knowledge, effortless user experience and real product trials.

Sukriti's concern: sponsorship may make recommendations feel biased. Rank independently of commission, include non-partners, clearly disclose commercial relationships and recommend reuse before purchase. Do not sell identifiable consumer data.

## 5. Validate before coding

| Priority | Scope |
|---|---|
| First | Interview regular makeup users; validate decision friction, shelf input effort and trust |
| Initial MVP hypothesis | Optional profile, inventory, mix-and-match, next purchase/tester recommendation, explanations |
| Later | Linked assessments, professional integration, virtual try-on, fulfilment, aggregate intelligence, Wrapped |

Success measures: first useful recommendation, confirmed existing product utilisation, recommendation satisfaction, repeat use, tester-to-purchase conversion, commission per active user and operating costs. Report avoided purchases and savings only where supported by actual user confirmation.

## 6. Workshop contributions

| Contributor | Input |
|---|---|
| Guest speakers / Syed | Clear commercialisation; solution-provider positioning; start with person data; technical delivery and connect products to people |
| Guruprabha | Commission messaging and cultural context |
| Sukriti | Sponsorship bias and trust |
| Yvette | Reuse existing skin-tone and skin-type assessments |
| Team direction | Regular makeup users, effortless discovery, inventory utilisation, tester-first purchase, Wrapped |

## 7. Repository

- `about.html`: mobile-first, self-contained visual business model, with circular model, JTBD and all four layers.
- `README.md`: source summary of agreed concept and assumptions.

To publish the visual documentation, open repository **Settings → Pages → Deploy from a branch → main → / (root)**. The About page is documentation; app.html is a browser-local fictional-data prototype, with no external API calls or live tester fulfilment. Keep secrets and personal data out of this public repository.

No dependencies or build step required.


## 8. Gate 2 — Ethics and self-love

**Comfortable with yourself. No purchase required.** Glossip celebrates natural skin tones and self-expression. Never promote skin whitening, even if trending or sponsored. Offer non-purchase options first; only recommend purchase choices when users choose to spend.

| Gate | Safeguards |
|---|---|
| Harm | No appearance shaming, attractiveness scores or spending pressure; reuse-first, budget and optional testers; flag ingredient uncertainty |
| Mislead | Attributed evidence, uncertainty, approximate virtual previews, disclosed commission and sponsorship, no invented statistics |
| Privacy | Design for UK GDPR; minimise data, appropriate consent and processing conditions, no selfie retention by default, correction/deletion, no identifiable data sales |
| Bias & exclusion | Diverse skin-tone testing, optional cultural context, non-partner inclusion, independent suitability ranking |

Sponsor eligibility: credible and safe product information, relevance, inclusion, transparent terms, privacy, independent ranking and no whitening promotion. Reject campaigns that conflict with self-love.

Reference safeguards: `safeguards.js` and `safeguards.test.js` demonstrate structured-input rules for whitening exclusion, reuse-first, explicit spending intent, budget, commission-invariant ranking and consent/confirmation gates. Run `node safeguards.test.js`. These are not complete natural-language moderation, clinical checks, authentication or GDPR compliance; production integration and adversarial testing remain required.

## 9. Confidence partnership hypothesis

- Relationship app → Glossip: user-initiated date preparation, self-care and post-breakup style rediscovery.
- Glossip → relationship app: optional guidance referrals when requested.
- Shared CONFIDENCE Credits: potential virtual try-on or relationship guidance redemption; validate economics and consent.
- Start with referral links/codes. No automatic exchange of profiles, relationship history, photos or emotional vulnerabilities.
- Avoid appearance-based pressure or breakup revenge framing. Confidence and worth do not require spending.

Concept-stage conditional ethics pass only; live integrations and partnerships remain unvalidated.


## 10. Founders and Guruprabha's follow-up

Third, Guruprabha, Sukriti and Yvette — MSc Innovation and Entrepreneurship, WMG students · 2026/27 cohort · DTI | Agentic AI Sprint.

Guruprabha highlighted incorrect product recommendations (allergens and sensitivity), inaccurate data, encryption and geographically appropriate cultural preferences. Verify ingredient data and provenance, withhold real recommendations when essential safety information is missing, and avoid medical claims. Encryption alone is not a sufficient privacy safeguard or evidence of GDPR compliance. Respect individual cultural preferences without regional stereotypes. Guruprabha raised an approval pathway for requested whitening; the existing no-promotion policy remains firm even on request, and approvals cannot override it.

## 11. Interactive app prototype

`app.html` uses an up to 402 × 874 CSS-pixel Pro-style frame on desktop, capped at the available viewport height with internal scrolling and responsive mobile layout. It includes sample shelf management, look ideas, optional tester discovery, budget gates, preferences, demo Wrapped and confidence partnership concept. It calls the reference policy module for ranking and tester confirmation. Products and scores are fictional; no real ingredient validation, live AI, virtual try-on, actual orders or cross-app data sharing. Browser-local demo state can be reset. Visual styling follows the mood board; design validation is pending. Browser and automated test execution remain outstanding.

## 12. Brand and interaction direction

Mood board supplied 9 December 2026: warm ivory (#FAF5ED), taupe (#A58C78), rosewood (#86564E), espresso (#382820), champagne (#EAD9BB). Use editorial serif selectively for identity, readable system sans-serif for controls and content, warm neutral surfaces, familiar outline icons with labels, and clear active states. Approachable rather than luxury. Desktop frame fits the viewport; header and navigation stay visible while content scrolls internally. Mobile uses the full dynamic viewport. Controls target at least 44 CSS pixels where practicable, with keyboard focus states and reduced-motion support. Accessibility and browser layout still require testing. No new imagery or external font dependencies added.

## 13. Human-first onboarding (V0.3)

Four optional onboarding steps: welcome, goal, optional undertone/skin feel, and sample or empty shelf. Skip/back supported; browser-local demo choices persist and can be reset. Human portrait imagery from Pexels ([portrait 1](https://www.pexels.com/photo/close-up-photography-of-a-woman-in-brown-top-8342516/), [portrait 2](https://www.pexels.com/photo/a-woman-smiling-20744304/), [makeup routine](https://www.pexels.com/photo/a-beautiful-woman-with-brown-eyes-looking-at-a-mirror-8214036/)) is illustrative, not evidence of actual product results or endorsement. Images load remotely; production should host approved assets locally and review privacy and image usage. Consistent line icons remain the interface standard. No actual personal or medical data requested. Onboarding and image rendering require browser testing.

Yvette proposed a brief lip-gloss application animation for page transitions; respect reduced-motion preferences. Founder name corrected to Guruprabha.

## 14. Mood-board typography

Playfair Display and DM Sans approximate the supplied mood board (exact typefaces unknown), with Georgia/system fallbacks. Human imagery is illustrative; remote fonts and photographs require connectivity. The About and app pages share the warm neutral visual direction.

## 15. Warm inclusive refinement and routing

`index.html` is the consumer app homepage; `app.html` mirrors it for legacy access. `about.html` is the consolidated group source of truth. Vercel clean URLs are enabled. Warm ivory, peach, rosewood and cocoa; approachable everyday portraits and no assumed skin type from images. Visual assets remain illustrative and require review for representation and rendering.

## 16. Sprint work packages

[Consolidated speaker prompt for Third](THIRD-PROMPT.md). WP01 shell and transition; WP02 optional profile; WP03 shelf search/add/remove; WP04 rule-based intent and illustrative looks; WP05 optional budget tester recommendations (comparison and live commerce pending); WP06 reference policy (production safety/privacy pending); WP07 integrations and partnership concepts only; WP08 local activity and feedback counts; WP09 About page and QA. Page transition 1.15s with kiss mark; opening 2.9s. No live AI or external orders. Full browser testing pending.

## 17. Unified master prompt — remediation sprint (9 December 2026)

WP numbering follows the new eleven-package master prompt, rather than the original nine-package workshop plan.

| WP | Change | Remaining |
|---|---|---|
| WP01 | Mobile-first frame, existing splash and accessible navigation retained | Actual device/browser QA |
| WP04 | Synthetic formulations and canonical product identifiers | Private editable inventory, verified real catalogue |
| WP05 | Policy v2: exact normalised synthetic ingredient conflicts, fail-closed incomplete records, wider whitening phrase detection, canonical IDs, tester availability, no photo or real purchase authorisation | Server-side enforcement, reviewed ingredient aliases, reliable evidence, real safety/permission/privacy testing; keyword detection remains incomplete |
| WP06 | Occasion changes product order/selection; outfit colour and style influence selection, simple application steps | True personalised intelligence, saved look CRUD, verified professional advice |
| WP07 | Recognise selected outfit colours in rule-based Ask Glossip | Contextual conversation and live AI |
| WP08 | Unavailable testers excluded, budget/spending gates retained | Product comparison and verified availability |
| WP11 | 27 policy assertions and 9 simulated app workflow checks executed successfully | Full T01–T16 suite, browser, security, accessibility and legal/clinical review |

All six targeted failures from the earlier stress test now pass in the revised synthetic test fixtures. No real sensitivities or medical data collected. Synthetic ingredient tokens are not real formulations. Policy runs in frontend JavaScript and does not establish backend trust. No claim of production readiness.

### Outfit styling partnership hypothesis
Another student group's outfit recommendation solution could complement Glossip: optional outfit colour/occasion input → owned-makeup look → optional discovery. The user manually chooses context; no live partner link, profile sharing, referral agreement or external integration. Validate user value, attribution, consent and commercial terms before connecting. This is separate from the existing relationship guidance partnership hypothesis.


## 18. Agentic AI — visual beauty intelligence (9 December 2026)

**Workshop insight:** The value of an agent is to access knowledge, process it and deliver it in the form most useful to the person, replacing manual steps rather than simply adding a chatbot. A relationship companion may benefit from guided voice conversation; beauty decisions require visual understanding and visual outputs.

**Glossip: SEE → THINK → SHOW → LEARN.** Preserve the Responsible Beauty Intelligence category and owned-product-first North Star. Visual Beauty Intelligence Agent describes the proposed experience, not a separate product.

```mermaid
flowchart TD
    A["SEE: outfit and inspiration images, user intent"] --> B["Retrieve authorised preferences, My Shelf, product evidence"]
    B --> C["THINK: interpret colours, plan combinations and rank owned products"]
    C --> D["Ethical validation: harm, information integrity, privacy, fairness"]
    D --> E["SHOW: illustrative looks and application guidance"]
    E --> F["User confirms, refines or rejects"]
    F --> G["LEARN: update only confirmed preferences and feedback"]
    G --> B
    D --> H["Withhold or redirect if validation fails"]
```

| Manual work | Proposed agent capability |
|---|---|
| Search inspiration and tutorials | Retrieve permitted visual references and contextual techniques |
| Remember makeup collection | Retrieve structured owned inventory |
| Match an outfit to makeup | Interpret outfit images or user-confirmed colours and preferences |
| Compare options | Assess evidence, budget, relevance and collection gaps |
| Imagine the result | Illustrate suitable combinations and application steps |
| Check ingredient concerns | Apply independent evidence-based validation; never guarantee safety |

Multimodality enables image understanding and illustration. Agentic behaviour requires goal-directed orchestration of retrieval, reasoning, tool use, validation, feedback and exception handling; image generation alone is not agentic AI.

### Execution priority

| Priority | Scope | Dependency / acceptance |
|---|---|---|
| P0 | WP02 secure data and WP05 backend ethical enforcement | Authorised retrieval, private persistence, fail-closed validation |
| P0 | WP06/07 grounded shelf-based combinations and outfit/inspiration interpretation | Valid product IDs; optional image processing only with verified permissions and data handling; manual colour input fallback |
| P1 | WP06 illustrative look output and refinement | Visuals grounded in selected products; label simulations and preserve natural complexions; no fabricated shade accuracy |
| P2 | Personal-photo virtual try-on | Separate verified privacy, security, consent, accuracy and ethical review |

Validate product choices before illustration and check final content for unsupported claims and prohibited promotion. Use licensed references or clearly labelled synthetic visuals; preserve natural skin tone and texture. No automatic ethnicity inference, attractiveness scoring, whitening, purchases or data sharing. Personal facial-image processing remains disabled until appropriate safeguards are verified. Offer a text/manual fallback when image services are unavailable.

### Current status and related decisions

This is a proposed capability and development direction, not evidence of live vision, image generation, autonomous agents or working AR. Existing prototype intelligence remains rule-based and frontend-local. The About page now has committed visual journeys, overconsumption and decision uncertainty, proposed UK beachhead and illustrative TAM/SAM/SOM, and the affiliate-first business model (commit 56b603c437478ca05b12a6b6dc7d193d0fa2bb2f). Market assumptions, external market benchmark and commercial terms require verification before external reliance. Production deployment of that commit was blocked by Vercel's daily API deployment limit; this documentation update does not assert a production release.

Next validation: compare text-only versus illustrated shelf-based looks with target users; measure useful-look completion, understanding of product selection, confirmed reuse, refinement effort and trust in the visual output. Do not optimise for purchase volume.


## 19. Gate 4 — Break It Before Users Do (9 December 2026)

Workshop test principle: seek failure, not confirmation. **Navigate** (can a first-time user finish unaided?), **Function** (do controls and states behave as intended?), **Complain** (what friction arises in the first 60 seconds?).

### Observed source-level test results
18 targeted checks were executed against the production-branch JavaScript using simulated interactions and policy calls. This was not a real browser session or independent human usability test.

| Finding | Priority / next action |
|---|---|
| Skipping onboarding populates three fictional items without a separate choice | P1 — explicitly distinguish sample shelf from empty shelf |
| Repeated saves increase a counter without a retrievable look record | P0 — save actual look records, deduplicate and allow retrieval/deletion |
| Repeated “tried” actions inflate activity counts | P1 — record deliberate, identifiable usage events |
| Blank and unrelated Ask requests generate everyday looks | P1 — ask for clarification or show an honest unsupported state |
| “I do not want to buy anything” routes to shopping | P0 — respect negation; only show commercial options on explicit positive spending intent |
| No search matches produces blank results | P1 — useful empty state and reset/clear action |
| Shopping permission remains active on revisiting discovery | P1 — reset or visibly reconfirm context-specific spending intent |
| Previous outfit colour silently carries into a new request | P1 — clarify retained context and permit easy reset |
| Reset leaves previous occasion selected | P1 — clear all transient state and test reset |
| Missing policy module shows misleading add-product guidance | P0 — fail closed and explain recommendation unavailable |
| Blocked browser storage still claims successful save | P0 — report actual write failure; offer session-only fallback |
| Additional indirect whitening wording bypasses explicit redirection; negative wording can be overblocked | P0/P1 — structured classification and independent policy enforcement; do not interpret a missed keyword as permission |

Passed checks: first-time welcome, reload of persisted onboarding, zero-budget exclusion and ordinary cosmetic coverage not being classified as whitening. These passes are narrow, not proof of overall safety. Earlier remediation passed six selected synthetic checks (27 policy assertions + 9 simulated workflow checks); the wider Gate 4 scenarios exposed further weaknesses. No contradiction: different fixtures and acceptance criteria.

### Navigate / Complain — hypotheses to validate with users
Potential friction: too many competing homepage actions; undertone terminology before useful guidance; sample products mistaken for one's own; no manual entry of actual products; weak rationale and no meaningful finished-look visual; no retrievable saved looks. These are hypotheses and source-derived observations, **not participant quotations or validated findings**.

Recommended first-time mobile journey: open → choose occasion or goal → choose sample shelf explicitly or add owned products → receive useful visual look → refine/save/try. Keep optional personalisation progressive. Test at least three independent users without facilitator guidance. Record first-click success, completion, time to first useful visual recommendation, confusion, errors and trust. Gate 4 decision: **not cleared**.

## 20. Agentic AI — ACCESS IMAGES → PROCESS → ILLUSTRATE (planning refinement)

This is the speaker's modality-specific value insight, expressed as the operational workflow behind SEE → THINK → SHOW → LEARN in §18. The relationship app may use guided voice conversation to replace manual advice searching; Glossip's agent should replace manual visual research, product identification, colour coordination and mental visualisation. Image generation alone is not agentic orchestration.

| Stage | Proposed behaviour |
|---|---|
| ACCESS | Retrieve authorised shelf IDs, variant-specific product pictures and swatches, approved inspiration images, attributed beauty knowledge, user-confirmed outfit and occasion |
| PROCESS | Interpret visible colours and candidate labels, request confirmation for uncertain product matches, plan owned-product-first combinations, independently validate provenance and ethical eligibility |
| ILLUSTRATE | Return visual look cards, labelled approximate swatches and illustrated steps grounded in eligible product IDs; explain selections and permit replacement/refinement |
| LEARN | Persist only authorised saves and confirmed feedback; learn useful combinations rather than attractiveness or spending propensity |

First visual MVP: approved or synthetic catalogue assets and illustrative models; no personal image uploads required. Later: permissioned collection/outfit photo recognition and optional personal try-on only after verified storage, deletion, consent, security and accuracy controls. Never infer ethnicity, nationality, skin conditions, ingredients or exact undertone from a photograph alone. Generated imagery is not clinical evidence, a verified shade match or live AR. Preserve natural complexion, facial structure and texture. Do not allow image-model or user prompts to override hard backend policy. On unavailable assets or failed validation, provide an honest fallback or withhold recommendations. No automated purchases or profile/image transfers.

### Work-package alignment (current 11-package master specification)
- WP01: preserve mobile-first brand, blush-to-ivory pitch gradient, inclusive human imagery and accessible controls.
- WP02: verify private data/RLS, consent and retention; design separate public catalogue and private image handling.
- WP03: optional progressive preferences; no mandatory selfie or sensitive input.
- WP04: approved product imagery, variant/shade metadata, manual entry and correction; candidate label recognition only once verified.
- WP05: backend ethical gates across text and images, structured product classification, provenance, independent output validation and fail-closed handling.
- WP06: meaningful grounded looks, visual swatches, illustrative steps, replace/refine and real saved-look records.
- WP07: multimodal agent orchestrates authorised retrieval, processing and illustration; supported-intent handling and manual fallback.
- WP08: visually compare eligible products only on explicit discovery intent, owned alternatives first.
- WP09: restricted governance and reporting; asset and classification review.
- WP10: confirmed usage and feedback metrics, no invented savings.
- WP11: Gate 4 regression, first-time mobile tests, image-grounding/failure, inclusion and privacy checks.

## 21. Backend preview and release boundary

WP02/WP05 foundation is implemented in an isolated branch, **not merged into main**: [backend preview branch](https://github.com/third-puto-warwick/glossip/tree/backend/wp02-wp05-preview) · [setup, architecture, release blockers and visual-agent plan](https://github.com/third-puto-warwick/glossip/blob/backend/wp02-wp05-preview/BACKEND-PREVIEW.md).

Written components: Supabase/PostgreSQL migration and RLS policies, same-origin API with verified identity and HttpOnly session cookie, guest/account separation, private shelf/profile/saved looks, consent and data controls, deterministic protected recommendation service with canonical IDs and independent validation. Structured guided Ask replaces unrestricted text in private mode until a supported AI integration is reviewed. Real sensitive information, uploads, real purchases and live generative AI remain disabled.

Executed in a JS harness with synthetic/mocked dependencies: 27 guest policy + 18 server policy + 18 mocked API assertions = 63 passed; frontend scripts parsed. Earlier branch builds reported READY. Actual SQL migration, real authentication, cross-account RLS, live persistence/consent/deletion, Playwright desktop/mobile, accessibility, security and AI integration tests were not executed. Dedicated Supabase test project and preview-only environment variables are required; never expose secrets. No production release until critical checks pass and owner explicitly approves. Deployment status is not equivalent to functionality/security verification.

### Next execution sequence
1. P0: remediate Gate 4 critical failures in an isolated development environment; configure disposable Supabase and verify backend permissions, persistence, consent/deletion and API failure behaviour.
2. P1: deliver an honest image-first visual journey with approved catalogue assets and actual saved looks; simplify first-use flow.
3. P2: connect a multimodal agent for goal-directed image retrieval, interpretation and illustration with independent validation.
4. P3: consider permissioned personal-photo recognition/try-on and partner handoffs after required reviews.

Both ecosystem opportunities remain exploratory: outfit styling group (user-selected outfit colour/occasion → Glossip owned-product look) and relationship guidance group (optional date/self-care and reciprocal guidance referrals; proposed CONFIDENCE Credits). No partner contract, live referral, data exchange or redeemable rewards are established. Relationship history, emotional vulnerabilities and photos are not automatically shared.

### Source-of-truth convention
README is the living group knowledge base; About is the public-facing venture narrative; THIRD-PROMPT.md preserves the original nine-package speaker exercise; the later eleven-package unified master specification and backend preview plan govern current engineering. Do not silently equate old and new WP numbering. All customer, market-sizing, commercial and partnership assumptions require validation. This entry documents planning and observed tests only; no feature or production release is implied.


## 22. Visual agent — guided implementation and Figma handover (9 Dec 2026)

**Release boundary:** isolated development branch, not production. The updated Figma export `Premium iPhone App(1).zip` contains Next.js/React frontend, agent route, deterministic selection tools and three illustrative assets. Source review identified fixed preference retrieval, incomplete inspiration analysis, partly hardcoded illustration/Shop Smarter and incomplete refinement continuity. Full React import, live image analysis and image generation are not part of this commit; the existing static premium FE is retained to avoid unverified framework/CMS migration.

### Value demonstration
SEE → THINK → SHOW → LEARN: confirmed outfit/occasion and optional local clothing-image preview → actual browser demo profile and current shelf → canonical product IDs, local colour guidance and independent synthetic-policy checks → dynamically coloured procedural face chart, actual selected products and steps → contextual refinements and explicit saved-look records. This is a **guided rule-based demonstration**, not a live AI agent or generated photorealistic result. No personal selfie, live AI calls, real safety claims, purchase, API credentials or image retention. Uploaded clothing images remain session-memory previews; colour confirmation is manual. Existing About, opening animation and policy file retained.

- Gloss Me Up and Ask Glossip share the guided selection path; requests do not automatically route to purchase recommendations.
- Outfit changes and removal of owned products affect selections; refinements preserve supported constraints and update the chart, selected items and instructions.
- Shop Smarter uses explicit purchase opt-in and category-level collection gaps, not commission ranking; fictional availability and price only.
- Saved look records retain product IDs and selected constraints, deduplicate and report storage errors; records are inspectable/deletable under Discover Me.
- Guided example: blue dress → Cobalt Warmth → more natural / five minutes → Blue Hour. Add the fictional berry tint and peach blush to the shelf to expose more meaningful substitutions.
- Next: import the latest Figma React UI/assets on an isolated branch, resolve CMS/build dependencies, implement genuine image interpretation and generated illustrations via protected backend, confirm permissions and capability labels, test browser flows and real backend before release.

### Change / AI log
- AI-assisted source audit and static implementation: `visual-agent.js`, `visual-agent-ui.js`, `visual-agent.test.js`, matching `index.html` and `app.html`.
- Executed 21 deterministic assertions in a JS harness using the existing policy, including outfit change, owned IDs, refinement continuity, synthetic conflicts, missing evidence, policy unavailable, whitening and explicit category gaps. Parsed UI and inline JS; no browser, mobile, accessibility, real AI, persistence integration or backend tests performed. No claim of comprehensive ethical clearance. Guided upload has no semantic image analysis and the face chart is a single stylised illustration, not diverse generated models.
- Full requirements remain in the uploaded Visual Agentic AI Demo specification (14 sections); staged implementation only. Gate 4 remains open. No manual Vercel deployment requested or initiated; Git-connected preview behaviour depends on project settings.


## 23. Dual-phone walkthrough and journey map (9 Dec 2026)

The root page now hosts two identical instances of `app.html`: manual exploration and guided autoplay. No cloned UI markup or independently maintained screens. Both share the same design, catalogue, agent and action handlers; the manual phone uses browser-local storage and the demo phone has isolated session storage. On small screens a switch presents one phone at a time. The standalone app remains available at `/app.html`.

Journey: welcome / goal → Discover Me preferences → add actual sample shelf items → royal-blue outfit and dinner request (SEE) → guided selection and policy validation (THINK) → procedural visual look and real product IDs (SHOW) → five-minute refinement (LEARN) → save → reopen saved records → explicit category-gap discovery → turn off shopping and return to reuse. The journey map reflects actual controller steps; user can pause, advance or restart. Trusted manual interaction pauses playback. Reduced-motion preference disables autoplay. Timing is presentation pacing, not simulated AI computation.

Mock inputs remain editable through existing controls: profile preferences, shelf add/remove, sample/optional local outfit preview and confirmed colour, occasion, request, refinement, saved look deletion, purchase opt-in and budget. Fixed fictional catalogue records are not a product-admin editor. No real purchase, live AI, image semantic interpretation, personal selfie processing or permanent photo retention.

Change/AI log: `index.html` dual-phone presentation shell; `app.html` shared app and storage namespace; `visual-agent-ui.js` isolated saved-look storage; `demo-journey.js` actual UI action sequence; `demo-player.js` playback and journey map. JS syntax and 10-step selector-driver harness executed; real browser, mobile layout and end-to-end click/persistence verification remain pending. Existing About and policy preserved. No production merge or manual deployment.


## 24. Agentic AI Sprint — reflection and applied learning (9 Dec 2026)

Source: team member's contemporaneous sprint notes, covering *The Room Has Changed*, vibe coding, the four product gates, and *The Agent's Code*. The open question “Entrepreneurship shifted investment from developing technology to ???” remains unresolved in the notes. Our interpretation (not an attributed speaker answer): as technology becomes accessible, scarce value may shift toward identifying worthwhile problems, contextual human judgement, validation and execution; access, data, expertise and resources are not necessarily equal.

### Product gates
1. Data, Logic, Interface, Connections: what persists, what decides, what the user can actually do, what authorised services exchange. Challenge: why not use ChatGPT directly? Glossip's proposed differentiation is the integrated visual workflow and structured owned shelf, not exclusive access to a model.
2. Ethics: harm (emotional and financial purchase pressure; reuse first), mislead (uncertain data/imagery), privacy (GDPR-by-design intent, not certified compliance), bias/exclusion (commission-independent ranking and transparent sponsor eligibility).
3. Prompt to product: describe problem and constraints → detailed product brief → work packages → iterative build. Base44 was explored; later Figma and GitHub iterations followed.
4. Break it: Navigate, Function, Complain. Find failure rather than prove success. Independent user and browser checks are still required.

### Agent gates
- One purpose, one trigger, one clear output: a user requests a look; agent retrieves authorised preferences and shelf plus approved knowledge, selects eligible owned products and returns visual plan, product IDs and application steps.
- Guardrails: classroom public-source/human approval-per-row example is not identical to Glossip's private-data use case. Preserve user authority and explicit consent; no automatic orders, unverified safety claims or whitening promotion.
- Design steps: sketch workflow, specify tool instructions and connect services. Zapier was the workshop exercise platform; Glossip's current implementation is a guided app workflow. API access is authorised and scoped; server credentials never belong in client code.
- Test and improve: break tests for unknown/removed products, insufficient evidence, refinement continuity and purchase permissions. Human contextual judgement remains central; only bounded, scalable workflows should be automated.

Modality-specific learning: ACCESS IMAGES → PROCESS → ILLUSTRATE, rather than another text-only chat interface. SEE → THINK → SHOW → LEARN expresses the Glossip journey. Current implementation has manual image-context confirmation, deterministic selection, procedural illustration and explicit saved-look records. Live image analysis, generated illustration and verified external sources are planned. No claim of a live AI agent or comprehensive ethical clearance.

Change/AI log: Added an editorial sprint-learning section to About (navigation anchor, responsive four-gate cards, passive vs purposeful product comparison, visual agent workflow and honest evidence boundary). Preserved previous public pitch and archive. The workshop's SDR/Apollo example is contextual instruction, not a Glossip integration. Source notes reference IMG_7651.HEIC, which was not supplied for this update; no slide content inferred. No production merge or manual deployment.

## 25. Combined app + About integration check (9 Dec 2026)

Linked the manual/guided dual-phone app directly to the sprint reflection and experience narrative, added a direct demo link from About, and aligned the current-demo roadmap with the actual guided implementation. Fresh demo bootstrap clears only its own session key before loading to avoid replaying stale demo state. Mobile deep-link selects the guided phone; manual local storage stays intact. The archive link opens the four-layer blueprint. Re-ran 21 guided-agent assertions and all 10 journey steps (22 selector-driver clicks), and parsed frontend scripts. These checks are not browser or independent user testing. Both updates remain on the same development branch, with no main merge or manual Vercel deployment. Live AI, full Figma migration, actual browser playback and backend verification remain pending.

## 26. V2 — Personal Beauty Intelligence (9 Dec 2026)

User direction supersedes outfit-first demo: personal colour workshop as acquisition hypothesis, guided skin self-report, camera-assisted inventory confirmation, owned-product creation and comparison. App home is agent-first; four compact feature tiles; voice/video buttons explicitly explain planned status. Shared app in manual or guided mode with adjacent active-step guide, isolated browser/session state. Demo path: unknown undertone → drape exploration → skin self-report → fictional recognition candidates → confirmation → create → refine → save → compare similar lipstick → reuse. Camera/file controls are local previews only (no network image processing or face diagnosis); sample recognition explicitly not derived from uploaded photos. RGB swatch overlap is approximate and not a formula or safety claim. Profile colour direction is user-confirmed preference, not measured undertone. Current sample catalogue and policy remain fictional. No affiliate incentive changes. About updated with compact experience flow, multimodal intelligence and acquisition/activation/monetisation diagrams; original venture archive retained. Voice/video, real recognition, secure backend, live AI illustration, optional real tester fulfilment and independent usability/visual QA remain pending. No main merge or deployment initiated.

QA: 28 combined logic assertions passed in JS harness; 10 journey steps exercised with selector stub (23 clicks). This is not DOM/browser E2E.

## 27. Shared brand favicon and desktop viewport fit

Added a shared `favicon.svg` G monogram in the existing oxblood/ivory editorial identity; repository contained no standalone G logo asset, so this is a reconstructed serif monogram rather than verified reuse of an original asset. Applied to index, standalone app and About; app headers use same mark. Desktop outer layout allocates remaining viewport height to the phone after header, mode controls and playback controls. Guide uses compact two-column stage list with a separate live active-step explanation. Embedded phone fills its frame; header/nav stay available and longer content scrolls inside. Short desktop or mobile windows fall back to scrolling rather than clipping. JS syntax and integration anchors checked; real browser viewport and favicon-cache verification pending. No production merge or manual deployment.

## 28. Restore editorial photography and original aesthetic

Restored original Pexels editorial portrait (8342516), natural beauty portrait (20744304) and makeup routine (8214036) to the V2 app; compact photo hero and supporting photo bands retain the agent-first interactions and viewport sizing. Restored About's original illustrated four-phone journey, reworded for colour workshop, inventory confirmation, look creation and comparison; preserved V2 diagrams. Images are illustrative and are not agent outputs. Same remote image sources as earlier app, not an exact import of the Figma photo assets. JavaScript parses and integration anchors verified; actual browser layout and remote image loading not verified.

## 29. Premium editorial refinement and shared-demo regression fix

Removed the extra square header mark; original circular G CSS mark remains, with matching favicon. Removed outside-phone headers and moved mode controls below the phone. Same clean /app route for both modes, isolated versioned sample stores, manual reset. Playback waits for initialization and intro transition; hidden demo does not run; manual input pauses playback. Editorial design restores portrait-led hero, typography, cream/oxblood surfaces, compact card hierarchy and visual tool labels, retaining V2. Executed all ten actual app event handlers via markup-driven DOM shim, checked look and comparison; not full browser or visual QA. AI-generated consistent human and messy/organized desk photos remain outstanding. Original photos retained.

## 30. Approved storyboard and realistic iPhone presentation

User approved the six-scene AI-generated visual journey: uncertainty → Discover Me → My Shelf → organise → Gloss Me Up → Shop Smarter. Seven WebP crops from the exact approved image are now stored under assets/story; no stock substitution in the core journey. Same fictional character and collection throughout. Both modes share /app with independent sample state; new v4 sample storage keys avoid stale demo state (previous v3 data is not deleted). Physical iPhone-style titanium bezel, side controls, Dynamic Island, status bar and home indicator surround the actual iframe; no outer header above phone. Six visual journey stages drive eleven real app action steps, with synchronized photographic guide, pause, next, restart and safe manual takeover. Colour workshop displays the same fictional subject with warm/cool drapes; confirmed shelf displays organised scene; owned look displays fixed illustrative photo only when brick, peach and bronze are the selected products, with dynamic chart for other combinations. Product comparison displays actual swatches. About experience now uses matching six-scene photo grid. All imagery clearly concept/simulated; no live recognition or facial analysis. Markup-driven JS harness executed all 11 steps with profile/shelf/look/saved/comparison assertions; syntax checked. Browser rendering and playback timing still require actual browser QA. Development branch only, no production merge or manual deployment.

## 31. Visual onboarding and approachable premium beauty studio

Consolidated educational/simulation disclosure at the presentation and About top, retained specific privacy and assessment limitations at the point of use. Both viewing modes now use the same full onboarding sequence, optional local face image or example face, unchanged photo with illustrative drapes, visual skin observation zones, one upload entry for inventory (camera, file, sample), confirmed categories with distinct cosmetic icons, template-first look guidance with optional free text last, separate inspiration and own-face previews, Shop Smart naming, and a playful rose/berry profile menu. Photos stay local and are not analysed; no automatic skin/undertone classification or real product recognition. Original fictional story images and physical iPhone preserved. 11 journey steps executed against generated markup and real event handlers in DOM shim; saved profile navigation tested. Real browser/camera QA outstanding. Branch-only update; automatic Git-linked preview may be generated, no main merge/manual deployment.

## 32. Stable shared phone, restored palette and visible intelligence

Reverted the pink/berry treatment to original ivory, oxblood and warm beige, retaining visual workshop/profile. One live shared phone replaces duplicate iframes: mode switches preserve screen, shelf, photos and saved looks for current session; restart clears that sample. Previous standalone manual browser storage remains untouched. Bounded in-phone scroll replaces scrollIntoView; fixed guide/status dimensions and top alignment reduce outer movement. Distinct lipstick tube, open blush compact and eyeshadow palette illustrations with category sections. All valid looks show photorealistic sample human imagery plus selected swatches; no generated personal try-on. Agent execution displays AI chip icon and returned operation statuses, not simulated live model calls. All 11 journey steps exercised using actual event handlers with markup DOM shim. Browser viewport/device QA not verified. Branch only, no production merge/manual deploy.

## 33. Gloss-wand guided playback and sample camera recognition

Added a fixed, pointer-events-none animated applicator cursor that moves to every actual rendered demo button before tapping; only inner phone content scrolls. Playback advances one action at a time, retains action position when paused, cancels scheduled clicks on takeover/restart, and waits for sample processing before confirmation. Same shared app controls let either mode open a sample camera viewfinder, capture a face or collection photo, and explicitly start inventory recognition. Recognition shows staged sample receipt, catalogue ID validation and candidate review; no live computer vision or device access in the sample camera. Candidates use distinct cosmetic icons, can be rejected, and are only added on confirmation. Real camera/file input remains local preview. Tested 31 actual action handlers across 13 journey steps in a generated-markup DOM shim with deterministic timers; verified photo capture, no shelf mutation before confirmation, rejected candidate, saved look and comparison. Real browser animation/viewport testing remains pending. Development branch only.

## 34. Photo-first menus and Use what I own journey

Added a selectable eight-stage owned-first walkthrough alongside the existing thirteen-stage full demo. The owned route chooses the actual onboarding goal, photographs and confirms the sample shelf, uses the real home menu's Use what I own action, creates alternative looks, refines and saves, then compares and reuses. Gloss wand and single shared phone preserved; switching demo scenarios resets the sample (confirmation after manual takeover). Replaced onboarding goals, home navigation, look templates and profile selection with photo-led cards using the seven existing approved photorealistic WebP crops. These are illustrative style references, not new generated images or guaranteed precise makeup previews. Less copy, same ivory/oxblood palette; no new illustration-only menu assets. Tested both routes using actual rendered action markup and deterministic timer shim: 21 steps, 56 button actions; confirmed owned-only look IDs, saved look, comparison and photo menu. No real browser visual QA. Branch-only change; separate Shop Smart tester work is not yet present in this branch and was not overwritten.

Follow-up: owned-first route now explicitly tries another blush, verified rose → peach with both products already owned; avoids claiming different product combinations when two templates select identical IDs.


## 35. Selectable journeys and Shop Smart simulation

Six selectable guided journeys run the exact same controls in one phone: full beauty story, profile/shelf, Use what I own, owned look, Shop Smart optional tester, and Shop Smart no-spend reuse. Selecting/restarting a route starts a fresh sample; manual takeover preserves the current session and stops the wand.

Shop Smart now requires a reviewed shelf before establishing a category gap. Exact ownership or approximate swatch overlap promotes reuse; a different shade in an existing category is not a gap. Only an opted-in shopper with an uncovered category can see eligible fictional testers within a chosen budget. The flow includes zero/low-budget no-results, explicit selection, separate review/cancel/confirm, and local simulated receipt history; no actual purchase capability, payment details, order, shipment, referrals or automatic inventory additions. Tester eligibility uses the existing synthetic formulation policy and gap logic; no real product safety claims.

Verification: `node shop-smart.test.cjs` exercises 23 policy/receipt assertions. `node browser-test.cjs` (requires Playwright and Chromium; optional PLAYWRIGHT and CHROME paths) runs the six routes against real DOM controls with accelerated timers and reduced motion. Checked all 44 desktop steps, exact device bounds and outer scroll position, narrow mobile viewport, manual takeover, cancellation, receipt confirmation and absence of shelf mutation. Browser fixture uses the branch's original story assets. Hosted animation at normal speed has not yet been fully audited. Preview branch only.

## 36. Consolidated educational production release

About now matches six selectable guided journeys, single live phone, sample camera and recognition, human reference imagery, owned-product logic, duplicate detection and optional budget-constrained tester mock checkout. Legacy outfit example explicitly future; workshop archive historical. Reused approved story photographs across public pitch. Compact single-row About nav (scrollable links on narrow viewports), shorter app header and presentation controls. Re-ran 23 Shop Smart policy/receipt assertions and validated six route definitions (44 stages). App script syntax checked. Prior branch README records accelerated/reduced-motion Chromium checks; this release's CSS has not been independently browser-tested. Educational prototype only; no payment, live recognition, fulfilled testers or commercial readiness. Integrated branch 440f24b is release source; unrelated backend and legacy branches not merged.

## 37. Expanded three-column demo studio

Moved the top journey selector into a left photographic six-card navigation panel, with view mode and playback controls beside the device. Enlarged the physical phone to nearly the full available height (up to 960px); no controls beneath it. Right panel shows current stage and chronological illustrated overview, including revisits to Shop Smart. Manual mode retains centred phone and hides journey cards/overview. Responsive tablet and mobile layouts preserve controls and state; hidden native selector remains as compatibility hook for existing automation. All six original routes (44 steps) unchanged; controller syntax and integration anchors checked. Actual browser visual QA and production release pending.

## 38. Compact split-pane studio

Six photo journey choices are now a fixed 3-by-2 grid rather than a vertical list. Desktop keeps three columns; split-pane widths 650–1099px with at least 570px height keep the phone alongside the controls and bounded illustrated overview, using a compact fixed-height layout with no outer page scrolling. True small/mobile and very short windows retain scrolling to avoid clipping. No app logic or journey changes. CSS checked for layout constraints; browser verification still outstanding.

## 39. Detail-rich illustrated overview

Fixed stretched fractional-height rows and hidden sublabels in the split-pane overview. Group consecutive steps into illustrated chapters with concise action labels derived from all 44 actual route steps, completion counts, subtle active outlines and larger photo thumbnails. Split-pane current scene and explanation share a compact horizontal row; overview uses two content-sized columns. Wide desktop uses a compact vertical timeline. Retains all six existing route choices and demo state. Verified JavaScript syntax and complete route label coverage; browser visual QA not performed. Preview only.

## 40. Prominent journey and About entry points

Bold action heading and concise invitation clarify that all six photo cards are selectable; corner arrows indicate exploration and a check indicates selection. Dedicated About Glossip button links to the existing separate pitch page, with stronger opening typography and unchanged claims/content. Maintains compact grid, palette and shared demo behavior. JS syntax and markup anchors checked; visual browser QA pending. Preview only.

## 41. Accent hierarchy and editorial About entry

Kept warm cream and original photography, introduced vermilion for primary actions, plum for mode/selection and editorial surfaces, teal for completed/next actions, gold for selected-card and About cues. Repositioned About below the journey/playback area as a compact illustrated editorial link, with a smaller split-pane treatment. Updated app primary/secondary/upload states and About hero CTA consistently. No demo, purchase policy or app logic changes. App script syntax and markup anchors checked; actual viewport visual verification pending. Preview only.

## 42. Restore supplied moodboard — production visual correction

User rejected introduced vermilion/plum/teal/gold accent palette. Recovered original 9 December moodboard specification already documented in README (warm ivory #FAF5ED, taupe #A58C78, rosewood #86564E, espresso #382820, champagne #EAD9BB), plus established oxblood #4B2223 logo. Restored those accents across studio, embedded app and About. Use white-ivory cards, rosewood primary actions, oxblood selection/editorial feature, champagne secondary actions and completion cues; no introduced hues. Preserved photo cards, About placement and all interactions. Source moodboard image itself not recovered; palette taken from recorded specification. App script syntax checked; browser visual QA pending. User explicitly authorized production release.

## 43. Native-mobile presentation

On actual mobile-width viewports, remove decorative device bezel, simulated status bar and home indicator; use the same iframe and shared app at full available width/height. Keep compact mode switch, prominent About link, native six-journey selector and playback controls, and expose illustrated details in an optional closeable panel. Desktop retains all original photographic cards and realistic phone. Selector synchronized across modes and viewport changes; guide cannot obscure manual mode. No change to original 44 route definitions or safeguards. JavaScript syntax and source integration checked; hosted mobile browser visual QA pending. Preview only until production authorization.

## 44. Independent manual exploration repair

The former mode switch simply paused and exposed the scripted iframe, sometimes leaving users mid-journey. Manual mode now lazily loads a separate instance of the exact same /app code inside the same visible device, with its own persisted sample state (glossip-manual-v5); guided playback and restart only affect the demo session. Returning to manual preserves its screen and edits; reset affects only manual. Explicit mobile grid/frame sizing and hidden iframe pointer-event rules prevent invisible frames or zero-height flex sizing from obstructing manual interaction. Existing original localStorage key remains untouched. JS syntax and actual controller mode-switch/reset checks passed in DOM/timer harness; all 44 original route definitions preserved. Real browser/Safari verification pending. Preview only.

## 45. About — dedicated intelligence architecture and current experience

Replaced generic V2 diagram with a standalone SEE → THINK → SHOW → LEARN architecture using approved photographic assets, local profile/shelf/intent inputs, actual rule-engine operations, independent policy checks, owned-product outputs and conditional Shop Smart outcomes. Distinguishes local simulated functions from future live AI and clarifies skin observations are not used as a diagnosis or automatic product-suitability assessment. Added six route cards derived from the actual 44-step journey definitions, tester decision fork and independent manual/demo session descriptions. Original historical group blueprint and business-model assumptions preserved. Existing moodboard and compact navigation retained. Checked source consistency and all six route cards, not a live-browser rendering test. Branch includes pending manual-mode fix; preview only, no production change.

## 46. Partner ecosystem visual

Section 08 now focuses on the two actual proposed student-group collaborations (outfit selector and relationship guidance app), not the broader commercial ecosystem in Section 07. Responsive connected diagram shows the person, optional outfit context to Glossip, two-way user-initiated relationship referrals and proposed CONFIDENCE Credits. Preserves consent boundaries and explicitly states that no partnership agreement or integration exists. Uses existing portrait and original moodboard; no new generated graphic embedded. Added Ecosystem nav anchor. Source checks passed; browser rendering not independently verified. Preview only.

## 47. About pitch-deck visual and routing polish

Public About now uses compact editorial slide-like sections, existing photorealistic assets, inline semantic diagrams and original moodboard. Customer persona, capabilities, trust, value flow, revenue equation, roadmap and sprint gates use concise visual structures. Full supporting explanations remain in expandable details. Original market assumptions, founders, archive, intelligence architecture and two specific student-venture partners preserved. Reduced section padding and oversized cards. Verified internal anchor targets, figures, existing cleanUrls and relative /about routing; added canonical production URLs and favicon where needed. Vercel preview hostname is normal, not a hardcoded wrong link. No new generated assets embedded or logic changes. Source checks only; browser visual QA pending. Branch includes manual-mode repair; production unchanged.
