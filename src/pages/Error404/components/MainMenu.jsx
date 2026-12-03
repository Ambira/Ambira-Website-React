import { sfx } from '../game/utils/audio';

export default function MainMenu({ onPlay, onReturnHome, areaTitle }) {
  return (
    <div className="e404-menu">
      <div className="e404-scanlines" />
      <h1 className="e404-title">404 :: THE LOST WEBSITE</h1>
      <p className="e404-subtitle">
        This page does not exist. Its remains drifted into the Lost Website{areaTitle ? `, near the ${areaTitle}` : ''}.
      </p>
      <div className="e404-menu-buttons">
        <button
          className="e404-btn e404-btn-primary"
          onClick={() => {
            sfx.ui();
            onPlay();
          }}
        >
          🎮 Play to Escape
        </button>
        <button
          className="e404-btn e404-btn-secondary"
          onClick={() => {
            sfx.ui();
            onReturnHome();
          }}
        >
          🏠 Return Home
        </button>
      </div>
      <p className="e404-hint">WASD / Arrows to move · Space to attack · Shift to dash · E to interact</p>
    </div>
  );
}
