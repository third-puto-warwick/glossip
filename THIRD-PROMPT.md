# Glossip. — Consolidated vibe-coding prompt for Third
9 December 2026 · DTI | Agentic AI Sprint · MSc Innovation and Entrepreneurship, WMG · 2026/27
Founders: Third, Guruprabha, Sukriti, Yvette

## Speaker's prompt
This is the problem I want to solve (Gate 1): Regular makeup users already own makeup but face fragmented advice, uncertainty about what suits them, decision fatigue, underutilised products and redundant purchases. Help them discover and express their style with what they own, and explore complementary products only if they wish to spend. This is a customer hypothesis, not a validated finding.

These are the ethical issues I will take care of (Gate 2):
- Harm: wrong products may cause irritation, allergies or sensitivity; verify ingredients, withhold real recommendations when essential safety information is missing, communicate uncertainty and refer clinical concerns to professionals. No appearance shaming, attractiveness scores or purchase pressure.
- Mislead: use accurate attributed data; distinguish user-confirmed facts, professional guidance and AI inference; disclose approximate previews, simulated data and commercial relationships.
- Privacy: minimise data, appropriate lawful basis and consent, secure storage, access controls, correction/deletion and no default facial image retention or identifiable data sales. Design towards UK GDPR; encryption alone is insufficient.
- Bias and exclusion: represent varied skin tones and skin types, respect individual cultural preferences without stereotypes, include non-partner products and exclude commission from suitability ranking. Reject whitening promotion even when requested, trending or sponsored.
- Self-love: comfort with oneself without spending; reuse first; optional purchase choices within budget, testers before full sizes where useful. No automatic orders or cross-app profile sharing.

I want to build a digital solution through vibe coding. Help me turn this idea into a digital solution and break it into sequential work packages for Base44 or the existing GitHub/Vercel app.

## Master product prompt
Build Glossip. — Wear your Gloss and Gossip! — a mobile-first personal beauty intelligence solution for regular makeup users. We connect users to relevant products and expertise; we do not manufacture or sell makeup. Core JTBD: When I wear makeup or consider buying something new, help me discover what suits me and make the most of what I own, so I can confidently express myself.

Revenue: primary affiliate commission on eligible external retailer purchases; future brand-funded testers, appropriately anonymised market insights, disclosed sponsorship and professional consultation revenue-sharing. Professionals/creators may require payment; validate economics. Rank by relevance and safety, not commission.

Four layers:
1. Data: optional user profile, cultural preferences, skin tone/undertone/type, owned inventory, product catalogue, attributed professional knowledge, recommendation history and confirmed feedback. Allow unknowns and progressive collection.
2. Logic: understand intent; combine user, inventory, product, expert and historical data; recommend owned products first; identify gaps; offer complementary tester/purchase options only on explicit spending intent; budget, safety, uncertainty and consent gates; learn from feedback.
3. Interface: branded opening, optional onboarding, Home, Shelf, Looks, Discover, Me, Ask Glossip, comparison, pro tips, Wrapped. Mobile-first with desktop phone fitting viewport, accessible labels and line icons, minimal text, no judgement. Warm ivory #FBF6EF, peach #F1D9C9, rose #DAB5A7, rosewood #A66B60, cocoa #49352D. Playfair Display selectively, DM Sans controls. Everyday inclusive human imagery and real skin texture, not luxury perfection. Kiss mark 💋 and lip-gloss transition with reduced-motion support.
4. Connections: OpenAI or equivalent, existing assessments, catalogue/barcode, professionals, brands, retailers, virtual try-on, fulfilment and secure backend. Mock clearly unless configured; never claim live integration. Partner relationship app: optional date/self-care and relationship guidance referrals; future CONFIDENCE Credits for virtual try-on or guidance, no automatic data sharing, no appearance-based worth claims.

## Work packages — build sequentially
Apply ethics throughout, not only in WP06. For each package, preserve existing functionality, test before proceeding, document limitations.

| WP | Build prompt | Acceptance check |
|---|---|---|
| WP01 Foundation | Responsive branded shell, opening and lip-gloss transition, Home/Shelf/Looks/Discover/Me navigation; accessible line icons and human imagery. | Desktop phone fits viewport; mobile scroll and navigation work; skip/reduced motion. |
| WP02 Profile | Optional welcome, goals, undertone and skin feel; allow unknown/skip; edit and reset; cultural preferences only if self-described. | Complete or skip onboarding; choices persist; no mandatory sensitive inputs. |
| WP03 Shelf | Search fictional catalogue, add/remove/edit owned products, visual swatches and categories; future scan/photo entry points. | Search, add/remove and reload persistence. |
| WP04 Intelligence | Interpret natural requests, combine relevant profile/inventory/catalogue/expert context; suggest looks and explain; collect feedback. Use simulated rules if no live AI. | Owned products first; clearly label simulated results; unknown intent and whitening handled safely. |
| WP05 Discovery | Compare cross-brand products, identify collection gaps, optional budget-based tester recommendations, disclose commissions after ranking; confirm simulated tester orders. | No purchase options by default; budget and duplicate gates; no real orders. |
| WP06 Ethics | Enforce Gate 2, test commission invariance, whitening, consent, safety and privacy; document residual risks. | Tests pass; no claims of clinical validation or GDPR compliance. |
| WP07 Connections | Modular future adapters for assessments, AI, catalogue, experts, virtual try-on and fulfilment; optional referral and credits concept. | Mock/live distinctions explicit; no personal profile sharing. |
| WP08 Learning | Save looks, confirm use, feedback and annual Wrapped based on recorded activity. | No invented savings or usage; reset works. |
| WP09 About & QA | About Glossip pitch page and founders, problem/JTBD/BMC/four layers/ethics/partnership; test startup, navigation, persistence, safety and responsive layout. | Source of truth preserved, tests and limitations documented. |

## Delivery
Demonstrate one complete journey: open → optional onboarding → add existing products → look recommendation → optionally explore tester → feedback. North Star: better beauty decisions, not more purchases. Measure first useful recommendation, confirmed utilisation, trust, repeat use and tester conversion. Validate user demand and commercial partnerships before production. Use fictional data in the workshop demo. Do not start real processing of sensitive data, real orders or external integrations without explicit configuration and appropriate safeguards.

For Base44: use this as the master brief, then implement the work packages one at a time. For GitHub/Vercel: preserve the existing app and About page rather than rebuilding from scratch.
