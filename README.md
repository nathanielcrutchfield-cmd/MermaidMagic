# Mermaid Magic

A chore game for kids: design a mermaid, do real chores, earn shells and sparkle, rescue your family from the evil twin.

- Spec: `docs/SPEC.md` · Project rules: `CLAUDE.md` · Original prototype: `prototype/index.html`
- Game numbers you can tweak: `src/content/` (economy, cosmetics, chores, family)

## Commands
- `npm install` (once)
- `npm run dev` (run locally, opens on your network)
- `npm test` (checks the shell math, approvals, daily reset, twin colours)
- `npm run build` (makes the installable offline app in `dist/`)
- `npm run icons` (redraws the app icon from the mermaid)

Every push to `main` is tested and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Where things live
- `src/mermaid/` the mermaid drawing, split into parts (Hair, Tail, Body, Face, Extras)
- `src/lib/game.ts` all game rules; `src/lib/twin.ts` evil twin logic
- `src/store.ts` saved state (IndexedDB on the device)
- `src/screens/` Lagoon, Chores, Dress Up, Rescue; `src/grownup/` parent gate and Grown-up Corner
