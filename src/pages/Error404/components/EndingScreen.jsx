export default function EndingScreen({ onContinueHome, onPlayAgain }) {
  return (
    <div className="e404-ending">
      <div className="e404-scanlines" />
      <h1 className="e404-ending-title">SYSTEM RESTORED</h1>
      <p className="e404-ending-sub">Navigation Successfully Recovered</p>
      <div className="e404-menu-buttons">
        <button className="e404-btn e404-btn-primary" onClick={onContinueHome}>
          Continue to Home
        </button>
        <button className="e404-btn e404-btn-secondary" onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  );
}
