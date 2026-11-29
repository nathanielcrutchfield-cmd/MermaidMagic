# Mermaid Magic — Product Spec v1.1

Status: prototype V1 done (`prototype/index.html`). This spec covers the next version: multiple kids, fully custom chores and family, new mermaid art, and an Ocean Explorer free-play world.

---

## 1. Core loop (unchanged)
Grown-up sets chores → child does a chore in real life and taps it → grown-up approves → child earns shells (to spend) + sparkle (permanent level) → spends shells on mermaid customization, uses sparkle to pop family bubbles and unlock ocean areas.

Economy defaults (put these in `src/content/economy.ts`):
- Approved chore: +10 shells, +1 sparkle (per-chore override allowed).
- Bonus Quest (see §6): +20 shells, +2 sparkle by default.
- Sparkle tiers: Pastel 0, Shimmer 5, Glitter 15, Super Glitter 30.
- Shells are spent; sparkle is never spent and never lost.

---

## 2. Profiles and login (multiple children)

### Household
One household per device. It holds a grown-up PIN, the family list, the chore library, and 1–6 child profiles.

### First-run setup (grown-up flow)
1. Welcome → grown-up creates a 4-digit PIN (asked twice). Stored as a salted hash, never plain text.
2. Add children: first name or nickname, age band (5–6, 7–8, 9+), favorite color (used for their profile tile). At least one child.
3. Build the family (§4). Defaults are offered but every item is editable.
4. Pick chores (§3) from presets or create custom ones, and assign each to one or more children.
5. Hand the device to the child → child sees the story intro, then designs their mermaid.

### Child login
- Launch screen = "Who's playing?" grid showing each child's mermaid portrait and name. Tap to enter.
- Optional per-child picture password (pick 3 of 9 sea-creature icons) to stop siblings from playing as each other. Off by default; grown-up turns it on per child.
- Switch Player button on the home screen returns to the picker.

### Grown-up access
- Lock button → parental gate (multiplication question, as in the prototype) → then the PIN.
- If the PIN is forgotten: reset requires answering 3 gate questions in a row. It clears only the PIN, never progress.

### Per-child data
Each child has their own mermaid, twin, shells, sparkle, owned items, rescued family members, explore progress, and chore assignments.

---

## 3. Fully customizable chores

### Chore fields
- Icon: pick from a bundled icon/emoji set (about 80 options), grouped by Morning, Hygiene, Room, Kitchen, School, Pets, Outdoor, Kindness.
- Fun name ("Polish your Pearls") and plain name ("Brush your teeth"). The fun name is optional; if blank, show the plain name.
- Routine: Morning, After School, Bedtime, or Anytime.
- Days: every day, weekdays, weekends, or specific days.
- Assigned to: one or more children.
- Reward: default shells/sparkle, optionally overridden per chore.
- Needs approval: on by default; grown-up can mark trusted chores as auto-approve.
- Voice line: defaults to reading the plain name aloud.

### Chore library
- Ships with ~30 preset chores (the prototype's 15 plus more) that the grown-up can add with one tap.
- Grown-up can create, edit, reorder (drag), duplicate, pause, and delete chores.
- Age-band presets: picking "5–6" suggests simpler chores.

### Approval
- Child taps → status "Waiting for grown-up" with a voice line.
- Grown-up Corner shows all pending chores across all children, grouped by child, with Approve / Not yet / Approve all.
- "Not yet" returns the chore to undone with no penalty.
- Daily reset at local midnight; history kept for 60 days (for a future grown-up progress view).

---

## 4. Fully customizable family (the people in the bubbles)

- The family is shared across the household (one list), but each child rescues them separately.
- Family member fields: name, type (person or pet), and a look.
  - Person look: pick from a set of simple portrait icons (varied skin tones, hair, glasses, beard, older/younger), or build a mini avatar with the same parts system as the mermaid (stretch goal).
  - Pet look: dog, cat, fish, bird, bunny, hamster, turtle, lizard, horse, or "other" with any icon.
- No defaults are forced: no pets, two moms, grandparents, one parent, step-siblings, cousins — any combination. 1–10 members.
- Rescue cost scales with the number of members: spread the bubbles evenly between 5 and 40 sparkle (stored in content config, editable).
- When all members are rescued: "Chapter complete" celebration, unlocks a special cosmetic, and story Chapter 2 starts (placeholder screen for now).

---

## 5. Mermaid design and art

### Customization categories (expand from the prototype)
Skin, face shape, eyes (style + color), eyebrows, nose, lips/mouth, cheeks (blush/freckles), hair style, hair color (incl. multi-color/ombré), hair accessories, top, arms/bracelets, tail style, tail color, tail pattern, number of fins (1–3 pairs), crown/headpiece, magical power effect (bubbles, stars, hearts, snowflakes trailing her), pet sidekick.

Each option: free or locked with a shell cost; some locked by sparkle tier or by rescuing family/finding things in Ocean Explorer.

### Evil twin
- Derived automatically from the child's mermaid, never stored separately.
- Same skin and body (they're twins). Colors flip to the opposite side of the color wheel and go dark; style choices flip to the opposite end of each list; expression becomes a smirk with angled brows; she gets a dark crown, a shark sidekick if the child has a pet, and shadow wisps.
- Name = the child's mermaid name spelled backwards (Marina → Aniram).

### Art direction (incoming)
Nate will add reference images to `design-refs/`. Approach:
- Match the reference style by redrawing the mermaid as layered SVG parts in code (same approach as the prototype, upgraded). This keeps every part recolorable and makes the twin work automatically.
- AI-generated full images (ChatGPT etc.) are for standalone art only: backgrounds, ocean areas, story scenes, family-in-bubble scenes, the app icon. Do not use them for dress-up parts, because separate generations won't line up as layers.
- If hand-drawn raster parts are used later: every part exported on the same transparent canvas (1024×1700), same body pose, named `category_option.png` (e.g. `hair-back_long.png`, `hair-front_long.png`), with recolorable parts drawn in grayscale so code can tint them.
- Sparkle tiers change the look: Pastel (flat), Shimmer (animated sheen on tail and hair), Glitter (twinkles), Super Glitter (colored twinkles plus a power trail).

---

## 6. Ocean Explorer (free-play world, works offline)

A Toca Boca / Avatar World style place where the child's mermaid swims around, taps things, and plays with no chores required. This gives kids a reason to open the app daily and gives grown-ups a way to reward extra effort.

### Map
An ocean map with areas the child taps to swim to:
1. Coral Reef — starting area. Fish to feed, anemones that wiggle, a hidden pearl.
2. Kelp Forest — hide-and-seek with a seahorse, a treasure chest.
3. Sunken Ship — dress-up trunk, telescope, a locked chest.
4. Pearl Lagoon — the mermaid's home to decorate (place furniture and stickers).
5. Ice Cave — unlocked at Glitter tier. Penguins, snowflake power.
6. Volcano Vent — unlocked by rescuing the whole family. The twin's hideout (Chapter 2 hook).

### What you can do in an area
- Tap creatures and objects for animations, sounds, and voice lines.
- Drag the mermaid and her pet around the scene.
- Find 3 hidden collectibles per area (stickers for a sticker book).
- Decorate the home in Pearl Lagoon with items bought with shells or found while exploring.

### Earning in Explorer
- Free play earns stickers and decor items, plus a small daily treasure: up to 5 shells a day from exploring (capped, configurable).
- "Going above and beyond" = Bonus Quests. The grown-up creates or picks a bonus (e.g. "Helped a sibling without being asked", "Read an extra book", "Kindness to a friend"). It appears in Explorer as a glowing treasure chest; it opens only after the grown-up approves it, and pays bonus shells and sparkle.
- Why the cap: if exploring paid as much as chores, kids would skip the chores. Real-life effort always earns the most.

### Limits
- Optional daily play-time limit set by the grown-up (e.g. 20 minutes). When time is up, the mermaid yawns and swims home; no hard cutoff mid-action.
- After the bedtime routine is approved, Explorer is closed for the night.

---

## 7. Grown-up Corner (expanded)
Tabs: Approvals · Chores · Family · Kids · Bonus Quests · Settings.
- Settings: change PIN, play-time limit, voice on/off, sound on/off, daily reset time, reset a child's progress (double confirm), export/import a backup file (JSON) so progress can move to a new device.

---

## 8. Data model (TypeScript sketch)
```ts
type Routine = 'morning' | 'after' | 'bed' | 'anytime';
type Household = {
  schemaVersion: number;
  pinHash: string; pinSalt: string;
  children: Child[];
  family: FamilyMember[];
  chores: Chore[];
  bonusQuests: BonusQuest[];
  settings: Settings;
};
type Child = {
  id: string; name: string; ageBand: '5-6' | '7-8' | '9+'; color: string;
  picturePassword?: string[];            // 3 icon ids
  mermaid: MermaidLook; mermaidName: string;
  shells: number; sparkle: number;
  owned: string[];                       // cosmetic ids
  rescued: string[];                     // family member ids
  explore: { unlockedAreas: string[]; stickers: string[]; homeLayout: PlacedItem[]; shellsEarnedToday: number; lastPlayDate: string };
  playMinutesToday: number;
};
type FamilyMember = { id: string; name: string; kind: 'person' | 'pet'; look: string; order: number };
type Chore = {
  id: string; icon: string; funName?: string; plainName: string;
  routine: Routine; days: number[];      // 0-6
  assignedTo: string[]; shells?: number; sparkle?: number;
  needsApproval: boolean; paused: boolean; order: number;
};
type ChoreLog = { date: string; childId: string; choreId: string; status: 'pending' | 'approved'; at: number };
type BonusQuest = { id: string; title: string; icon: string; childId: string; status: 'offered' | 'claimed' | 'approved'; shells: number; sparkle: number };
type MermaidLook = Record<string, string>;  // categoryId -> optionId
```
Persist with a schema version. Write a migration that imports the prototype's localStorage key `mermaid-magic-v1` into a household with one child.

---

## 9. Build order (milestones)
Each milestone ends with a working build Nate can open on the iPad.

**M1 — Port and set up.** Vite + React + TS project, PWA, IndexedDB persistence. Port the prototype screens (Lagoon, Chores, Dress Up, Rescue, Grown-up Corner) and the SVG mermaid with no behavior changes. Done when it looks and plays the same as the prototype and works offline after first load.

**M2 — Household, PIN, multiple children.** First-run setup, "Who's playing?" picker, per-child data, optional picture password, switch player. Done when two kids can each have their own mermaid and shells on one iPad.

**M3 — Custom chores and family.** Chore library with presets, full editor (icon, names, routine, days, assignees, reward, approval), drag to reorder. Family editor with people and pets, any combination, scaled rescue costs. Done when a family with no pets and three kids can be set up end to end.

**M4 — New mermaid art.** Rebuild the SVG parts to match `design-refs/`, add the expanded categories, keep the twin logic working. Done when Nate signs off on the look.

**M5 — Ocean Explorer.** Map + Coral Reef + Pearl Lagoon home first, then the remaining areas. Stickers, daily capped shells, Bonus Quest chests, play-time limit.

**M6 — App Store prep.** Capacitor iOS wrap, app icon, splash screen, recorded voice lines, privacy policy page, Kids category checklist, TestFlight build.

---

## 10. Open questions for Nate (defaults in brackets)
- Explorer daily shell cap [5 shells a day].
- Picture passwords on by default? [off].
- Max children per household [6].
- Should siblings see each other's mermaids in Explorer? [not in v1.1].
- Classroom/teacher version [later product, not in this build].
