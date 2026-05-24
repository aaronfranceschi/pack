# Pack Opening Prototype

Triumph-style **3D mystery pack opening** for web (React + Three.js). Built for client discovery / milestone 1 demo.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Deploy to Vercel

1. Push this folder to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) → **Import** your repo.
3. Vercel auto-detects **Vite**. Confirm:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**.

Or with the CLI:

```bash
npm i -g vercel
vercel
```

No env vars required for this prototype. WebGL runs in the browser over HTTPS on Vercel.

## Flow

1. **Select** — horizontal row of 3 packs (2D); left/right arrows or tap a pack.
2. **Open** — lightweight 3D open animation only (no carousel WebGL).
3. **Revealed** — rarity overlay; choose another pack.

## Adding a new pack (no new 3D work)

1. Export pack artwork as PNG or SVG (~512×768, front face).
2. Add an entry in `src/data/packs.ts`:

```ts
{
  id: 'summer-drop',
  name: 'Summer Drop',
  textureUrl: '/textures/summer-drop.png',
  accent: '#ff6b6b',
}
```

The same `PackBox` mesh maps the image onto all faces. Optional: separate textures per face later.

## React integration

Mount `App` or reuse `PackSelector` + `OpeningScene`. Pass API card data into `onReveal` when the open animation finishes.

## Stack

- Vite + React 18 + TypeScript
- `@react-three/fiber`, `@react-three/drei`, Three.js
- Zustand for flow state

## Next polish (milestone 2+)

- GLB pack models with animated rig (lid tear, foil peel)
- Sound design + haptics
- Server-driven card payload + rarity VFX tiers
- Mobile performance pass (instancing, texture compression KTX2)
- Preload assets; reduce layout shift

## Asset checklist for designer

| Asset | Size | Notes |
|-------|------|--------|
| Pack front | 1024×1536 PNG | Safe zone center 70% |
| Card front | 1024×1434 PNG | Rarity border baked or separate |
| Optional env map | HDR | Studio lighting |
