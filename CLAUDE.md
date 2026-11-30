# Mermaid Magic — Project Instructions for Claude Code

## What this is
A kids' game (ages 5–9, built first for 1st graders) for iPad/iPhone. Kids design a mermaid, do real-world chores, and earn shells and sparkle that unlock customization and story progress. An evil twin (the mermaid's exact opposite) has trapped the child's family in magic bubbles; sparkle pops them. Goal: the Apple App Store, Kids category.

The owner is Nate (non-engineer, builds with Claude). His wife is a first-grade teacher and his daughter is the first tester. Explain decisions in plain language and keep him able to test on the iPad at every step.

## Source of truth
- `docs/SPEC.md` — the full feature spec, data model, and build order. Read it before starting any milestone.
- `prototype/index.html` — the working V1 prototype (single file, vanilla JS). It is the reference for look, feel, game loop, the code-drawn mermaid (`mermaid()` function), and the evil-twin color logic (`opposite()`). Port its behavior; do not keep building inside that file.
- `design-refs/` — Nate's reference images for the new mermaid art style. When images appear here, match their style (see "Art" in SPEC.md).

## Tech stack (decided)
- Vite + React + TypeScript.
- Mermaid and twin drawn as layered SVG React components (ported from the prototype) so every part can be recolored in code.
- State: Zustand, persisted to IndexedDB (via `idb-keyval`) with a versioned schema and migrations.
- PWA (vite-plugin-pwa) so it installs to the iPad home screen and works fully offline.
- Later: Capacitor to wrap the same app for the iOS App Store. Building the iOS app needs a Mac with Xcode.
- No backend in this phase. All data stays on the device.

## Hard rules (Apple Kids category + COPPA)
- No third-party analytics, ads, tracking SDKs, or crash reporters that send data off device.
- No accounts, no network calls for user data, no camera or microphone, no collecting real names beyond a first name or nickname stored locally.
- Anything that leaves the app or costs money goes behind the parental gate.
- All art, audio, and fonts are bundled locally. The game must fully work with no internet.
- Google Fonts are fine for now only if self-hosted (bundle the font files).

## Kid UX rules
- Reading practice: every line in the game appears as a word bubble for the child to read (Nate, Nov 2026). Reading aloud is an optional grown-up setting (off by default) for pre-readers. Big icons and tap targets of at least 60px.
- No punishment mechanics. Missing chores never removes anything the child earned, and nothing "dies" or gets sad.
- No timers that pressure, no streak-loss shame.
- Portrait and landscape on iPad; iPhone portrait must work.
- Respect `prefers-reduced-motion`.

## Working style
- Build in the milestone order in SPEC.md. Finish and demo one milestone before starting the next.
- After each milestone: run it, list what changed in plain language, and give Nate steps to test it on the iPad.
- Keep components small. Put game content (chores, cosmetics, areas, costs) in data files under `src/content/`, not hard-coded in components, so Nate can tweak numbers.
- Write simple tests for the economy and data logic (shell math, approvals, daily reset, twin color inversion).
