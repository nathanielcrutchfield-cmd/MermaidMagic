# Art style notes (from Nate's reference screenshots, Nov 29 2026)

Nate shared screenshots of a popular kids' avatar game as the target *feel* for M4.
Match the general style only. Do not copy that game's characters, logos, UI layouts or assets.

What to aim for:
- Chibi proportions: big head (about 1/3 of total height), small body, short limbs.
- Large glossy eyes with two white highlights, coloured iris, visible lashes; small nose; wide expressive mouth.
- Thick, dark, slightly warm outlines (not black) around every part; flat colour fills with one soft shade.
- Soft round blush on cheeks; optional freckles.
- Chunky, sculpted hair with clear shapes (buns, pigtails, braids) and a couple of highlight streaks.
- Palette: saturated purple/magenta UI backgrounds, candy pink, aqua/teal, sunny yellow accents.
- UI chrome: fat rounded buttons with thick outlines and a darker bottom edge; stickers with outlined white-pill labels.

What NOT to bring over:
- Real-money coin shops, "starter packs", "best value" banners. Mermaid Magic never sells to kids;
  shells are earned only through approved chores (Kids category + CLAUDE.md hard rules).

Screenshots themselves: save them into this folder (design-refs/) from your phone/Mac so later sessions can see them.

## Town and room references (Nate, Nov 29 2026)
Screenshots of the same game's title screen, scrolling town map, a clothing shop and a bakery café.
Not committed (public repo, someone else's art). What we took from them:
- Title screen: big chunky logo, cast of characters, one giant round Play button.
- Town: a wide side-scrolling map packed with colourful buildings, vehicles moving, lots of small detail.
- Rooms: crowded with things to pick up; counters with machines; characters behind counters who idle and talk;
  everything gently moving (lamps, steam, fish in windows).
Our version: an underwater town with our own buildings and characters (Ollie the Octopus, Coach Shelly).

## New chibi style (Nate, Dec 2026) — style-town.png, style-lagoon-night.png, style-dressup.png, style-salon.png
Applies everywhere. Key traits:
- Head about half the figure; tiny body with hands held together; no ears showing.
- Glossy "candy" hair with big white highlight shapes; soft scalloped fringe; long hair wide and wavy.
- Big sparkly eyes (star + round highlights), soft round blush, tiny pink smile.
- Tail: rounded two-lobe "bubble" fin with gloss.
- Thinner, softer plum outlines; pastel palette (pink, lilac, mint, sky, butter yellow).
- Sea creatures and objects have kawaii faces (happy closed eyes, little smiles, blush).
- UI: puffy pastel panels, shell-topped title banners, sparkles.
Stage 1 (done): the mermaid, twin, family, mermaid friends.
Stage 2–5 (Dec 2026): more chibi (head ~60% of figure, short chubby tail, shorter long hair); rounder fish with
bigger eyes; jellyfish with happy closed eyes; pastel palette pass on town, buildings, rooms (scripts/soften.py);
smiling jellyfish street lamps and starfish; pastel puffy UI with shell-topped title banners; Lagoon sea-floor
scene with moon and stars at bedtime.

## Painted backgrounds (Nate, Dec 2026)
Nate made empty rooms in ChatGPT; they are the real backgrounds now (public/scenes/*.webp, 1600×900,
originals in design-refs/painted/). Interactive pieces are drawn on top (src/town/scenes/*Photo.tsx) and
room layouts (src/content/places/*.ts) are positioned to match each painting's shelves and counters.
Counter fronts are re-drawn from the painting on top of the shop characters (PhotoCutout) so they stand behind.
To change a room's painting: replace the .webp and re-check the shelf/counter positions.
