import { useState } from 'react';
import { PLACES } from '../content/places';
import { TownMap } from './TownMap';
import { Place } from './Place';

/** Ocean Town: the map, or the place you swam into. */
export function Town({ onExit }: { onExit: () => void }) {
  const [placeId, setPlaceId] = useState<string | null>(null);
  const place = placeId ? PLACES[placeId] : null;
  if (place) return <Place key={place.id} place={place} onExit={() => setPlaceId(null)} />;
  return <TownMap onEnter={setPlaceId} onExit={onExit} />;
}
