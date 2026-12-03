const FRAGMENT_META = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'blog', label: 'Blog', icon: '📝' },
  { id: 'projects', label: 'Projects', icon: '💼' },
];

export default function HUD({ fragments, hearts, maxHearts, objective, areaTitle, onReturnHome, toast }) {
  return (
    <div className="e404-hud">
      <div className="e404-hud-top">
        <div className="e404-hud-fragments">
          {FRAGMENT_META.map((f) => (
            <span key={f.id} className={`e404-frag-pill ${fragments?.[f.id] ? 'e404-frag-collected' : ''}`}>
              {f.icon} {f.label}
            </span>
          ))}
        </div>
        <div className="e404-hud-hearts">
          {Array.from({ length: maxHearts }).map((_, i) => (
            <span key={i} className={i < hearts ? 'e404-heart-full' : 'e404-heart-empty'}>
              {i < hearts ? '❤️' : '🖤'}
            </span>
          ))}
        </div>
      </div>

      <button className="e404-hud-home-btn" onClick={onReturnHome} title="Return Home">
        🏠 Home
      </button>

      {areaTitle && <div className="e404-hud-area">{areaTitle}</div>}
      {objective && <div className="e404-hud-objective">{objective}</div>}
      {toast && <div className="e404-hud-toast">{toast}</div>}
    </div>
  );
}
