# MEXC Trading System — Signal Pipeline Visualization

Interactive React Flow visualization of the MEXC trading bot's signal processing pipeline.

## Features

- **Interactive Flow Diagram**: Pan, zoom, and explore the complete trading system architecture
- **Color-Coded Components**: Visual distinction between schedulers, APIs, processors, scorers, and executors
- **Animated Data Flow**: See how data flows through the system in real-time
- **Terminal-Inspired Design**: Dark theme with monospaced typography and electric accents

## Tech Stack

- React 18
- Vite 6
- React Flow 11
- Google Fonts (JetBrains Mono, Orbitron)

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture Overview

The visualization shows the complete signal processing pipeline:

1. **Scheduler** (purple) — Main orchestration loop
2. **Exchange APIs** (cyan) — Order book, OHLCV, funding rate
3. **Feature Engine** (lime) — `compute_features()` with RSI, wicks, TP hit rate
4. **Scoring System** (amber) — 9 weighted metrics → composite score
5. **Decision Gate** (amber) — score ≥ 0.70 AND violations < 2
6. **Executor** (red) — Order placement and risk management

## Controls

- **Scroll** to zoom in/out
- **Drag** to pan around the canvas
- **Hover** over nodes for highlight effects

## Customization

- **Nodes**: Edit `src/data/flowData.js` to modify positions, labels, or add new nodes
- **Styles**: Customize colors and layout in `src/App.css`
- **Node Types**: Add new node types in `src/components/CustomNodes.jsx`

## Component Structure

```
src/
├── components/
│   ├── CustomNodes.jsx    # All node type components
│   ├── Header.jsx          # Terminal header with status
│   ├── Legend.jsx          # Color-coded component legend
│   └── ControlsHint.jsx    # Keyboard controls overlay
├── data/
│   └── flowData.js         # Nodes and edges configuration
├── App.jsx                 # Main React Flow setup
├── App.css                 # Terminal-inspired styling
└── index.css               # Global resets
```

## License

Part of the MEXC Trading Bot project.
