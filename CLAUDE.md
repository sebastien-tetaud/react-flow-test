# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start Vite development server
- `npm run build` - Create production build
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Architecture

This is a ReactFlow-based visualization of a trading signal pipeline for MEXC perpetual futures. It displays the flow from data ingestion through signal generation to order execution.

### Key Files

- `src/App.jsx` - Main ReactFlow canvas with state management (nodes, edges, viewport)
- `src/data/flowData.js` - Declarative node and edge definitions (positions, connections, styling)
- `src/components/CustomNodes.jsx` - 8 custom node types (Scheduler, API, Processor, Decision, Executor, ActionLong, ActionSkip, ActionExecute)
- `src/components/` - Header, Legend, ControlsHint UI components

### Node Types & Color System

| Type | Color | Purpose |
|------|-------|---------|
| Scheduler | Purple | Entry point, main loop |
| API | Cyan | Exchange API calls |
| Processor | Lime | Feature engine |
| Decision | Amber | Scoring & validation |
| Executor | Red | Order execution |

### Data Flow Pattern

Nodes and edges are defined declaratively in `flowData.js`. Each node has `id`, `type`, `position`, and `data` (label, title, subtitle, optional badge). Edges include color-coded styling matching the flow stage.

## Tech Stack

- React 19 with Vite 8
- ReactFlow 11.11 for node-based diagrams
- ESLint 9 (flat config format in `eslint.config.js`)
- Deployed to Vercel
