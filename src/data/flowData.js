import { MarkerType } from 'reactflow';

// Define colors (matching CSS variables)
const COLORS = {
  cyan: '#06b6d4',
  lime: '#84cc16',
  amber: '#f59e0b',
  red: '#ef4444',
  dim: '#6b7280'
};

export const initialNodes = [
  // Scheduler
  {
    id: 'scheduler',
    type: 'scheduler',
    position: { x: 50, y: 150 },
    data: {
      label: 'ORCHESTRATOR',
      title: 'Scheduler',
      subtitle: 'Main loop • every 1s'
    }
  },

  // Exchange API calls
  {
    id: 'api-orderbook',
    type: 'api',
    position: { x: 350, y: 50 },
    data: {
      label: 'EXCHANGE API',
      title: 'fetch_order_book()',
      subtitle: 'Top 20 levels • 1s interval'
    }
  },
  {
    id: 'api-ohlcv',
    type: 'api',
    position: { x: 350, y: 175 },
    data: {
      label: 'EXCHANGE API',
      title: 'fetch_ohlcv()',
      subtitle: '1h candles • historical + latest'
    }
  },
  {
    id: 'api-funding',
    type: 'api',
    position: { x: 350, y: 300 },
    data: {
      label: 'EXCHANGE API',
      title: 'fetch_funding_rate()',
      subtitle: 'Perp funding • 5min refresh'
    }
  },

  // Feature Engine
  {
    id: 'feature-engine',
    type: 'processor',
    position: { x: 700, y: 150 },
    data: {
      label: 'FEATURE ENGINE',
      title: 'compute_features()',
      subtitle: 'RSI, wicks, TP hit rate, micro trend, volume z-score',
      badge: 'NumPy/Pandas pipeline'
    }
  },

  // Scorer
  {
    id: 'scorer-metrics',
    type: 'decision',
    position: { x: 1050, y: 100 },
    data: {
      label: 'SCORING ENGINE',
      title: 'score_entry()',
      subtitle: '9 weighted metrics → composite score'
    }
  },
  {
    id: 'scorer-violations',
    type: 'decision',
    position: { x: 1050, y: 225 },
    data: {
      label: 'VALIDATION',
      title: 'Check violations',
      subtitle: 'Count metrics with score < 0.5'
    }
  },
  {
    id: 'scorer-total',
    type: 'decision',
    position: { x: 1050, y: 350 },
    data: {
      label: 'AGGREGATION',
      title: 'Compute weighted total',
      subtitle: 'Σ(weight × score) ∈ [0, 1]'
    }
  },

  // Decision node
  {
    id: 'decision',
    type: 'decision',
    position: { x: 1400, y: 200 },
    data: {
      label: 'DECISION GATE',
      title: 'score ≥ 0.70 AND violations < 2',
      subtitle: 'Dual-gate filter for entry safety'
    }
  },

  // Actions - LONG branch
  {
    id: 'action-long',
    type: 'actionLong',
    position: { x: 1750, y: 100 },
    data: {
      subtitle: 'Proceed to execution layer'
    }
  },
  {
    id: 'executor',
    type: 'executor',
    position: { x: 2100, y: 50 },
    data: {
      label: 'EXECUTION LAYER',
      title: 'Executor',
      subtitle: 'Order placement & risk management'
    }
  },
  {
    id: 'exec-refetch',
    type: 'actionExecute',
    position: { x: 2450, y: 25 },
    data: {
      title: 'Re-fetch order book',
      subtitle: 'Safety check before entry'
    }
  },
  {
    id: 'exec-buy',
    type: 'actionExecute',
    position: { x: 2450, y: 120 },
    data: {
      title: 'Place limit buy',
      subtitle: 'Entry at best bid'
    }
  },
  {
    id: 'exec-tp',
    type: 'actionExecute',
    position: { x: 2450, y: 215 },
    data: {
      title: 'Place TP limit sell',
      subtitle: '+0.20% profit target'
    }
  },
  {
    id: 'exec-sl',
    type: 'actionExecute',
    position: { x: 2450, y: 310 },
    data: {
      title: 'Place SL stop order',
      subtitle: 'Risk management layer'
    }
  },

  // Actions - SKIP branch
  {
    id: 'action-skip',
    type: 'actionSkip',
    position: { x: 1750, y: 300 },
    data: {
      subtitle: 'Wait for next hour'
    }
  }
];

export const initialEdges = [
  // Scheduler to APIs
  {
    id: 'e1',
    source: 'scheduler',
    target: 'api-orderbook',
    animated: true,
    style: { stroke: COLORS.cyan, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e2',
    source: 'scheduler',
    target: 'api-ohlcv',
    animated: true,
    style: { stroke: COLORS.cyan, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e3',
    source: 'scheduler',
    target: 'api-funding',
    animated: true,
    style: { stroke: COLORS.cyan, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },

  // APIs to Feature Engine
  {
    id: 'e4',
    source: 'api-orderbook',
    target: 'feature-engine',
    label: 'orderbook',
    style: { stroke: COLORS.cyan, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e5',
    source: 'api-ohlcv',
    target: 'feature-engine',
    label: 'OHLCV',
    style: { stroke: COLORS.cyan, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e6',
    source: 'api-funding',
    target: 'feature-engine',
    label: 'funding',
    style: { stroke: COLORS.cyan, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },

  // Feature Engine to Scorer
  {
    id: 'e7',
    source: 'feature-engine',
    target: 'scorer-metrics',
    label: 'enriched candle + book metrics',
    style: { stroke: COLORS.lime, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },

  // Scorer internal flow
  {
    id: 'e8',
    source: 'scorer-metrics',
    target: 'scorer-violations',
    style: { stroke: COLORS.amber, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e9',
    source: 'scorer-violations',
    target: 'scorer-total',
    style: { stroke: COLORS.amber, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e10',
    source: 'scorer-total',
    target: 'decision',
    style: { stroke: COLORS.amber, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },

  // Decision to actions
  {
    id: 'e11',
    source: 'decision',
    target: 'action-long',
    label: 'YES',
    style: { stroke: COLORS.lime, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e12',
    source: 'decision',
    target: 'action-skip',
    label: 'NO',
    style: { stroke: COLORS.dim, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },

  // LONG branch execution - sequential flow
  {
    id: 'e13',
    source: 'action-long',
    target: 'executor',
    style: { stroke: COLORS.lime, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e14',
    source: 'executor',
    target: 'exec-refetch',
    label: 'step 1',
    style: { stroke: COLORS.red, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e15',
    source: 'exec-refetch',
    target: 'exec-buy',
    label: 'step 2',
    style: { stroke: COLORS.red, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e16',
    source: 'exec-buy',
    target: 'exec-tp',
    label: 'step 3',
    style: { stroke: COLORS.red, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  },
  {
    id: 'e17',
    source: 'exec-tp',
    target: 'exec-sl',
    label: 'step 4',
    style: { stroke: COLORS.red, strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff', width: 20, height: 20 }
  }
];
