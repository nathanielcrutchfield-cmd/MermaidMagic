// Helpers for rooms that use Nate's painted backgrounds (public/scenes/*.webp).
import { SceneSvg } from './common';

const url = (name: string) => `${import.meta.env.BASE_URL}scenes/${name}`;

/** A piece of the painted background drawn again ON TOP (e.g. a counter front that hides a character's lower half). */
export function PhotoCutout({ photo, points }: { photo: string; points: string }) {
  const id = `cut-${photo.replace(/\W/g, '')}`;
  return (
    <SceneSvg>
      <defs><clipPath id={id}><polygon points={points} /></clipPath></defs>
      <image href={url(photo)} x="0" y="0" width="1600" height="900" clipPath={`url(#${id})`} preserveAspectRatio="none" />
    </SceneSvg>
  );
}
