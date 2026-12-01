// A family member drawn in the game's style (merperson or sea pet).
import { FAMILY_LOOKS, type FamilyMember } from '../content/family';
import { DEFAULT_LOOK, type Look } from '../content/cosmetics';
import { Mermaid } from '../mermaid/Mermaid';
import { SeaKitty, SeaPup } from '../town/sealife';

/** close = head and shoulders (for bubbles); otherwise the whole merperson. */
export function FamilyPortrait({ member, close = false, still = false }: { member: Pick<FamilyMember, 'look'>; close?: boolean; still?: boolean }) {
  const f = FAMILY_LOOKS[member.look] ?? FAMILY_LOOKS.mom;
  if (f.pet) {
    return (
      <svg viewBox={close ? '-70 -78 150 140' : '-80 -90 170 170'} className="famArt" aria-hidden="true">
        <g className={still ? '' : 'fishBob'}>{f.pet === 'kitty' ? <SeaKitty /> : <SeaPup />}</g>
      </svg>
    );
  }
  const p = f.person!;
  return (
    <div className="famArt">
      <Mermaid look={{ ...DEFAULT_LOOK, ...p.look } as Look} shortHair={p.shortHair} beard={p.beard} still={still} viewBox={close ? '14 0 172 200' : undefined} />
    </div>
  );
}
