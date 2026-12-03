import { useState } from 'react';
import { sfx } from '../game/utils/audio';

export default function MuteButton() {
  const [muted, setMuted] = useState(sfx.isMuted());

  return (
    <button
      className="e404-mute-btn"
      onClick={() => {
        const next = !muted;
        sfx.setMuted(next);
        setMuted(next);
      }}
      aria-label={muted ? 'Unmute' : 'Mute'}
      title={muted ? 'Unmute' : 'Mute'}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  );
}
