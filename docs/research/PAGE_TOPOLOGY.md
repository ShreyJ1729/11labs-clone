# ElevenLabs.io Page Topology

## Global
- **Background:** #FDFCFC (eggshell)
- **Container width:** min(100%, 81.5rem) = 1304px max
- **Outer gutter:** 20px (1.25rem)
- **Inner gutter:** 8px
- **Page font (body):** Inter, weights 100-900
- **Heading font:** Waldenburg (proprietary) — weights 300, 400, 700. Use **Geist** as substitute (similar geometric grotesque feel).
- **Display heavy:** WaldenburgFH (FettHalbschmal — 700 condensed) — substitute with **Geist Bold**.
- **Mono:** JetBrains Mono / Geist Mono.
- **Color palette:** blue, cyan, green, magenta, neutral, orange, purple, red, teal, yellow scales (50-950 each).

## Section Order (top → bottom)
1. **Nav (header)** — sticky on scroll, has shrink behavior. Logo "ElevenLabs" + 6 menu items + Login/Sign up/Contact sales.
2. **Hero** (`.block-section`, h:327) — "Bringing technology to life" + 2 CTAs + descriptive paragraph.
3. **Stacked Cards Hero** (h:712) — 3 colorful cards (AI Voice Generator, Eleven Creative, Agents, API) — appears to be a scroll-driven stack carousel.
4. **Trust Header** (h:52) — "Trusted by leading developers and enterprises" + Read all stories link.
5. **Logo Marquee** (h:279) — scrolling logos of customers (Twilio, Disney, KPN, TVS, Telus, Cisco, Epic Games, Nvidia, Revolut, Meta, Bertelsmann, Ukraine, Deliveroo, Chess.com, Deutsche Telekom, Meesho, Harvey, Salesforce).
6. **Two Platforms Heading** (h:269) — "Two platforms built on the same research foundation" big headline.
7. **Two Platform Cards** (h:522) — ElevenCreative + ElevenAgents side-by-side cards with feature images.
8. **ElevenCreative Header** (h:388) — "Create, edit and localize in one AI platform" + Learn more.
9. **Creative Bento Grid** (h:876) — 5 feature tiles (All-in-one AI editor, voice/timeline UI mock, etc.)
10. **Creative Customer Stories** (h:124) — 3 tile row: NVIDIA, Clay, Duolingo.
11. **ElevenAgents Header** (h:388) — "Deploy agents that talk, type, and take action".
12. **Agents Bento Grid** (h:832) — chat conversation mockup + Omnichannel feature tiles.
13. **Agents Customer Stories** (h:124) — Deliveroo, Meesho, Cars24.
14. **ElevenAPI Header** (h:308) — "Or build anything with a powerful host of APIs" + Explore docs.
15. **API Tiles** (h:378) — Text to Speech / Speech to Text API tile grid.
16. **Showcase Header** (h:269) — "Showcasing the global impact of AI audio research".
17. **Showcase Cards** (h:566) — Tabbed section (Creative/Agents) with 4 image cards (NVIDIA, Dali, Ukraine, McConaughey).
18. **Research Header** (h:285) — "Research that redefines human technology interaction" + paragraph.
19. **Research Timeline** (h:496) — horizontal timeline of model releases (Multilingual v2, Turbo v2, Flash v2.5, etc.)
20. **Latest Research Cards** (h:298) — 2 large image cards: Scribe v2 + Eleven Music.
21. **Safety Header** (h:227) — "Safety, built in" + Learn more.
22. **Safety Cards** (h:450) — 3 cards: Moderation, Accountability, Provenance with icons.
23. **Updates Header** (h:226) — "Latest updates" + All posts.
24. **Blog Cards** (h:578) — 3 blog post cards with images.
25. **Final CTA** (h:192) — "The most realistic voice AI platform" + Talk to sales / Create an AI agent.
26. **Footer** (h:939) — Language switcher + 4-column link grid + bottom copyright row.

## Layout Notes
- Site uses a centered container with side borders (`.container border-overla...` class in CTA).
- Most sections are inside `.blocks` wrapper with `.block-section` children.
- Each section has its own padding/margins; no scroll-snap. Standard scroll behavior.
- Header has fixed/floating shrink mode (separate fixed nav at `tw-fixed tw-top-0 tw-z-[9998]`).

## Interaction Models
- **Nav:** sticky-on-scroll (separate hidden fixed nav slides down when scrolling past hero).
- **Stacked cards:** likely scroll-driven (need to test).
- **Logo marquee:** infinite scroll animation (CSS).
- **Showcase tabs:** click-driven Creative/Agents tab switcher.
- **Hover:** cards have subtle hover effects.
