# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React + Vite visualization application for displaying a MEXC trading bot's signal processing pipeline using React Flow. The app features an interactive flow diagram with terminal-inspired aesthetics, showing how trading signals flow from scheduler through APIs, feature processing, scoring, and execution.

## Development Commands

```bash
# Start development server (runs on port 5173 by default)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Architecture

### Component Structure

The application follows a clean separation between data, UI components, and the main app:

- **[src/App.jsx](src/App.jsx)**: Main React Flow container with state management for nodes/edges, handles user interactions (drag, zoom), and composes the full UI (Header, Legend, ControlsHint)
- **[src/data/flowData.js](src/data/flowData.js)**: Single source of truth for the entire flow diagram structure - all nodes and edges with positions, styling, and data
- **[src/components/CustomNodes.jsx](src/components/CustomNodes.jsx)**: 8 distinct node type components (SchedulerNode, ApiNode, ProcessorNode, DecisionNode, ExecutorNode, ActionLongNode, ActionSkipNode, ActionExecuteNode) - each exports a functional component following React Flow's node interface
- **[src/components/Header.jsx](src/components/Header.jsx)**: Terminal-style header with system status
- **[src/components/Legend.jsx](src/components/Legend.jsx)**: Color-coded legend for node categories
- **[src/components/ControlsHint.jsx](src/components/ControlsHint.jsx)**: Keyboard controls overlay

### Node Type System

The app uses 8 custom node types that map to different stages of the trading pipeline:

1. **scheduler** (purple) - Main orchestration loop
2. **api** (cyan) - Exchange API calls (order book, OHLCV, funding)
3. **processor** (lime) - Feature engine processing
4. **decision** (amber) - Scoring and decision gates
5. **executor** (red) - Execution layer
6. **actionLong** (green) - Long signal action
7. **actionSkip** (gray) - Skip action
8. **actionExecute** (red) - Individual execution steps

Each node type has a corresponding component in [CustomNodes.jsx](src/components/CustomNodes.jsx) that defines its visual appearance and structure.

### Data Flow Pattern

The flow data ([src/data/flowData.js](src/data/flowData.js)) exports two arrays:

- `initialNodes`: Array of node objects with `id`, `type`, `position {x, y}`, and `data {label, title, subtitle, badge?}`
- `initialEdges`: Array of edge objects with `id`, `source`, `target`, optional `label`, `style`, `animated`, and `markerEnd`

All styling is color-coordinated using CSS variables defined in [App.css](src/App.css).

### Design System

Terminal-inspired aesthetic with:
- Dark charcoal background (`#0a0e1a`)
- Electric cyan (`#06b6d4`), lime (`#84cc16`), amber (`#f59e0b`), red (`#ef4444`), purple (`#a855f7`) accents
- JetBrains Mono monospaced font for code/technical content
- Orbitron display font for headers
- Animated grid background with pulse effects
- All colors defined as CSS variables in `:root` for consistency

## Adding New Nodes

1. Add node definition to `initialNodes` in [src/data/flowData.js](src/data/flowData.js):
```javascript
{
  id: 'unique-id',
  type: 'processor', // or existing type
  position: { x: 500, y: 200 },
  data: {
    label: 'CATEGORY LABEL',
    title: 'Node Title',
    subtitle: 'Description text',
    badge: 'Optional badge' // only for processor nodes
  }
}
```

2. Add connecting edges to `initialEdges`:
```javascript
{
  id: 'e-new',
  source: 'source-node-id',
  target: 'unique-id',
  label: 'optional label',
  style: { stroke: '#06b6d4', strokeWidth: 2 },
  animated: true, // optional
  markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
}
```

## Creating Custom Node Types

If you need a completely new node type:

1. Create the component in [src/components/CustomNodes.jsx](src/components/CustomNodes.jsx):
```javascript
function MyCustomNode({ data }) {
  return (
    <div className="custom-node node-custom">
      <Handle type="target" position={Position.Left} />
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
      {data.subtitle && <div className="node-subtitle">{data.subtitle}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
```

2. Export it in the `nodeTypes` object at the bottom of [CustomNodes.jsx](src/components/CustomNodes.jsx):
```javascript
export const nodeTypes = {
  // ... existing types
  myCustom: MyCustomNode
};
```

3. Add corresponding styles in [src/App.css](src/App.css) using the pattern `.node-custom { ... }`

## Tech Stack

- **React 19** - UI framework
- **Vite 8** - Build tool with HMR
- **React Flow 11** - Flow diagram library
- **ESLint 9** - Linting with flat config format
- Google Fonts (JetBrains Mono, Orbitron)

## Project Context

This visualization was created to display the architecture of a MEXC trading bot's signal pipeline. The flow shows:
1. Scheduler orchestrating 1-second intervals
2. Parallel API calls to MEXC (order book, OHLCV, funding rate)
3. Feature computation (RSI, wicks, TP hit rate, micro trend, volume z-score)
4. Scoring system with 9 weighted metrics
5. Decision gate (score ≥ 0.70 AND violations < 2)
6. Execution layer with 4-step order placement (refetch, buy, TP, SL)

The visualization helps understand the complete data flow from market data ingestion to order execution.
