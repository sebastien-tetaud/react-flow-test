export default function Header() {
  return (
    <div className="terminal-header">
      <h1>MEXC Trading System</h1>
      <p>Signal Pipeline Visualization — SOL/USDC:USDC Perpetual Futures</p>
      <div className="status-indicator">
        <div className="status-dot"></div>
        <span>System Active</span>
      </div>
    </div>
  );
}
