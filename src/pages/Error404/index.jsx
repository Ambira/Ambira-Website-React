import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CRTIntro from './components/CRTIntro';
import MainMenu from './components/MainMenu';
import HUD from './components/HUD';
import EndingScreen from './components/EndingScreen';
import MuteButton from './components/MuteButton';
import EasterEggs from './components/EasterEggs';
import PhaserGame from './game/PhaserGame';
import EventBus from './game/EventBus';
import { resolveEntryFromPath } from './game/utils/urlRouter';
import './Error404.css';

// stages: 'intro' -> 'menu' -> 'playing' -> 'ending'
export default function Error404() {
  const location = useLocation();
  const navigate = useNavigate();

  const entry = useMemo(() => resolveEntryFromPath(location.pathname), [location.pathname]);
  const reducedMotion = useMemo(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const [stage, setStage] = useState('intro');
  const [fragments, setFragments] = useState({ home: false, blog: false, projects: false });
  const [hearts, setHearts] = useState(3);
  const [objective, setObjective] = useState('');
  const [areaTitle, setAreaTitle] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    const offs = [
      EventBus.on('fragments', setFragments),
      EventBus.on('hearts', setHearts),
      EventBus.on('objective', setObjective),
      EventBus.on('area-title', setAreaTitle),
      EventBus.on('toast', (msg) => {
        setToast(msg);
        const t = setTimeout(() => setToast(''), 2600);
        return () => clearTimeout(t);
      }),
      EventBus.on('game-complete', () => setStage('ending')),
    ];
    return () => offs.forEach((off) => off());
  }, []);

  const goHome = () => navigate('/');

  return (
    <div className="e404-root">
      {stage === 'intro' && (
        <CRTIntro lines={entry.lines} onComplete={() => setStage('menu')} reducedMotion={reducedMotion} />
      )}

      {stage === 'menu' && (
        <MainMenu onPlay={() => setStage('playing')} onReturnHome={goHome} areaTitle={entry.areaKey} />
      )}

      {(stage === 'playing' || stage === 'ending') && (
        <div className="e404-game-wrap">
          <PhaserGame startAreaKey={entry.areaKey} />
          {stage === 'playing' && (
            <HUD
              fragments={fragments}
              hearts={hearts}
              maxHearts={3}
              objective={objective}
              areaTitle={areaTitle}
              onReturnHome={goHome}
              toast={toast}
            />
          )}
          {stage === 'ending' && (
            <EndingScreen
              onContinueHome={goHome}
              onPlayAgain={() => {
                setFragments({ home: false, blog: false, projects: false });
                setStage('menu');
              }}
            />
          )}
          <EasterEggs />
        </div>
      )}

      <MuteButton />
    </div>
  );
}
