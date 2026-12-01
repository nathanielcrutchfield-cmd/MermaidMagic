// Start screen: Nate's painted title picture (public/scenes/title.webp) and one giant Play button.
import { chime, say } from '../lib/sound';

export function TitleScreen({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="title titlePhoto" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}scenes/title.webp)` }}>
      <button className="playBtn" aria-label="Play" onClick={() => { chime(3); say('Mermaid Magic!'); onPlay(); }}>
        <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M36 24 L78 50 L36 76 Z" fill="#fff" stroke="#4a2a45" strokeWidth="5" strokeLinejoin="round" /></svg>
      </button>
      <div className="version">Version {__BUILD__}</div>
    </div>
  );
}
