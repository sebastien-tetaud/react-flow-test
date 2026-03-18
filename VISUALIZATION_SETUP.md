# Trading System Visualization — Setup Complete

## What Was Created

A production-ready React + Vite application that visualizes your MEXC trading bot's signal processing pipeline using React Flow.

## Location

```
.claude/skills/dashboard/trading-flow/
```

## Access

**Dev Server**: http://localhost:5174/

The server is currently running! Open this URL in your browser to see the interactive visualization.

## Features

✨ **Interactive Flow Diagram**
- Pan, zoom, and explore the system architecture
- Drag nodes to reorganize (positions are maintained during session)
- Animated data flow along edges

🎨 **Terminal-Inspired Design**
- Dark charcoal background with electric cyan/lime accents
- JetBrains Mono monospaced font for technical precision
- Orbitron display font for headers
- Animated grid background with pulse effects

🎯 **Color-Coded Components**
- **Purple** — Scheduler (orchestration)
- **Cyan** — Exchange APIs (data sources)
- **Lime** — Feature Engine (processing)
- **Amber** — Scoring/Decision nodes
- **Red** — Execution layer

## Quick Commands

```bash
# Navigate to project
cd .claude/skills/dashboard/trading-flow

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Stop current dev server
# Use Ctrl+C or kill the process
```

## Project Structure

```
trading-flow/
├── src/
│   ├── components/
│   │   ├── CustomNodes.jsx     # 8 node type components
│   │   ├── Header.jsx           # Terminal header with live status
│   │   ├── Legend.jsx           # Color-coded component legend
│   │   └── ControlsHint.jsx     # Keyboard controls overlay
│   ├── data/
│   │   └── flowData.js          # Complete pipeline definition
│   ├── App.jsx                  # Main React Flow setup
│   ├── App.css                  # Terminal styling (350+ lines)
│   └── index.css                # Global resets
├── package.json
└── README.md
```

## Customization Guide

### Adding a New Node

1. **Define node data** in `src/data/flowData.js`:
```javascript
{
  id: 'my-new-node',
  type: 'processor',  // or scheduler, api, decision, executor
  position: { x: 500, y: 200 },
  data: {
    label: 'CATEGORY',
    title: 'Node Title',
    subtitle: 'Description',
    badge: 'Optional badge'  // only for processor nodes
  }
}
```

2. **Connect with edges**:
```javascript
{
  id: 'e-new',
  source: 'source-node-id',
  target: 'my-new-node',
  label: 'Optional label',
  style: { stroke: 'var(--accent-cyan)' },
  animated: true  // optional
}
```

### Creating a Custom Node Type

Add to `src/components/CustomNodes.jsx`:
```javascript
function MyCustomNode({ data }) {
  return (
    <div className="custom-node node-custom">
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
    </div>
  );
}

// Export it
export const nodeTypes = {
  // ... existing types
  myCustom: MyCustomNode
};
```

Add styles in `src/App.css`:
```css
.node-custom {
  border-left: 3px solid #your-color;
  /* custom styles */
}
```

### Changing Colors

Edit CSS variables in `src/App.css`:
```css
:root {
  --bg-primary: #0a0e1a;      /* Main background */
  --accent-cyan: #06b6d4;      /* API nodes */
  --accent-lime: #84cc16;      /* Processor nodes */
  --accent-amber: #f59e0b;     /* Decision nodes */
  --accent-red: #ef4444;       /* Executor nodes */
  --accent-purple: #a855f7;    /* Scheduler nodes */
}
```

## Technologies Used

- **React 18** — Component framework
- **Vite 6** — Build tool with HMR
- **React Flow 11** — Flow diagram library
- **Google Fonts** — JetBrains Mono (monospace), Orbitron (display)

## Next Steps

1. **View the visualization**: Open http://localhost:5174/
2. **Customize nodes**: Edit `src/data/flowData.js` to adjust positions or labels
3. **Modify styling**: Update `src/App.css` for color/layout changes
4. **Add interactivity**: Extend node components with click handlers or tooltips
5. **Deploy**: Run `npm run build` and serve the `dist/` folder

## Screenshots Location

Consider taking screenshots and adding them to:
- `docs/architecture/` — System architecture documentation
- `README.md` — Main project README

## Production Deployment

```bash
# Build optimized bundle
npm run build

# Output will be in dist/
# Serve with any static file server:
npx serve dist
# or deploy to Vercel, Netlify, etc.
```

The build is optimized, minified, and ready for production deployment.
