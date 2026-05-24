# Pack Opening Experience — Proposal (Draft)

**Client:** Collectibles platform (web, React)  
**Reference:** Triumph-style 3D pack carousel + opening + card reveal  
**Prepared by:** Aaron  

---

## Goal

Ship a browser-based, high-quality pack opening flow for the new web app: rotating pack selection, cinematic open sequence, and collectible reveal — integrated with your React codebase.

## Scope — Milestone 1 (Prototype) ✅

**Timeline:** 3–5 business days  
**Estimate:** ~12–18 hours  

| Deliverable | Description |
|-------------|-------------|
| 3D pack carousel | Rotating packs, tap/arrow selection, highlighted active pack |
| Open interaction | CTA triggers full-screen opening sequence |
| Animation sequence | Shake → open → card rise → flip → particles |
| Dynamic pack art | 2D texture URL per pack (no per-drop 3D modeling) |
| React integration | Mountable scene + Zustand flow state |
| Placeholder assets | SVG/gradient packs & cards until design is ready |

**Out of scope (prototype):** blockchain hooks, sound, custom GLB models, backend wiring.

## Scope — Milestone 2 (Production polish)

**Timeline:** 1–2 weeks after prototype sign-off  
**Estimate:** ~30–40 hours  

- Custom pack GLB + rigged lid/tear animation  
- Rarity-tier VFX (glow, confetti, screen flash)  
- Mobile responsiveness & performance (60fps target)  
- Asset preloading & loading states  
- Integration with your API (pack purchase → reveal payload)  
- Handoff docs for your React team  

## Scope — Milestone 3 (Optional)

- Second flow variant (blockchain vs non-chain)  
- Multi-card pulls / bulk open  
- Analytics events (open_started, reveal_complete)  

---

## Your question: new pack designs

**Yes — automated for the prototype approach.**

Each pack is the same 3D box mesh. Your designer exports a **front-face image** (PNG/SVG). We set `textureUrl` in config — no new modeling per launch.

For **premium** production (foil, holographic, unique shapes), we’d use one rigged GLB and still swap albedo/roughness maps, or occasional new models for special editions.

## Assets needed from your team

| Asset | Format | Owner |
|-------|--------|--------|
| Pack artwork | PNG 1024×1536 | Designer |
| Card artwork | PNG per item | Designer |
| Brand colors / rarity rules | Doc or Figma | Designer |
| Card JSON from API | id, name, rarity, imageUrl | Backend |

I can join Slack with your designer to spec safe zones and export settings.

## Integration approach

1. npm package or `/features/pack-opening` folder in your repo  
2. `<PackOpeningExperience packId={id} onComplete={card} />`  
3. Your devs own routing/checkout; I own 3D scene + animation state machine  
4. Reveal data passed in when API returns (prototype uses mock random card)  

## Pricing

| Milestone | Hours (est.) | Rate | Total |
|-----------|--------------|------|-------|
| M1 Prototype | 12–18 | $70/hr | $840 – $1,260 |
| M2 Polish | 30–40 | $70/hr | $2,100 – $2,800 |
| **M1+M2 bundle** | — | — | **~$2,000 – $3,000** |

Fixed-price option available after M1 demo if scope is locked.

## Availability

Can start immediately after scope approval. First working prototype deliverable within **3–5 days** (placeholders OK).

## Open questions (for your team)

1. Exact Triumph references — which screens to match 1:1 vs differentiate?  
2. Single card per pack or multi-reveal?  
3. Target devices (desktop-only first vs mobile parity)?  
4. Will card art be square (trading card) or other aspect ratio?  
5. API contract for open result (fields + timing: animate before or after network)?  

---

*This repo contains the Milestone 1 prototype. Run `npm install && npm run dev` to preview.*
