import { useEffect, useState } from 'react';
import { sfx } from '../game/utils/audio';

const LINE_DELAY = 420;

export default function CRTIntro({ lines, onComplete, reducedMotion }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [flicker, setFlicker] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return undefined;
    }

    if (visibleCount >= lines.length) {
      setFlicker(true);
      const t = setTimeout(onComplete, 500);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      sfx.ui();
      setVisibleCount((c) => c + 1);
    }, LINE_DELAY);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleCount, reducedMotion]);

  return (
    <div className={`e404-crt-intro ${flicker ? 'e404-crt-flicker' : ''}`}>
      <div className="e404-scanlines" />
      <div className="e404-crt-text">
        {lines.slice(0, visibleCount).map((line, i) => (
          <div key={i} className="e404-crt-line">
            {line}
          </div>
        ))}
        {visibleCount < lines.length && <span className="e404-cursor">_</span>}
      </div>
      <button className="e404-skip-btn" onClick={onComplete}>
        Skip intro
      </button>
    </div>
  );
}
