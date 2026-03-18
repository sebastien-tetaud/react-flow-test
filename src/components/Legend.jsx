export default function Legend() {
  return (
    <div className="legend">
      <div className="legend-title">Component Types</div>
      <div className="legend-item">
        <div className="legend-color" style={{ background: 'var(--accent-purple)' }}></div>
        <div className="legend-label">Scheduler</div>
      </div>
      <div className="legend-item">
        <div className="legend-color" style={{ background: 'var(--accent-cyan)' }}></div>
        <div className="legend-label">Exchange API</div>
      </div>
      <div className="legend-item">
        <div className="legend-color" style={{ background: 'var(--accent-lime)' }}></div>
        <div className="legend-label">Feature Engine</div>
      </div>
      <div className="legend-item">
        <div className="legend-color" style={{ background: 'var(--accent-amber)' }}></div>
        <div className="legend-label">Scorer/Decision</div>
      </div>
      <div className="legend-item">
        <div className="legend-color" style={{ background: 'var(--accent-red)' }}></div>
        <div className="legend-label">Executor</div>
      </div>
    </div>
  );
}
