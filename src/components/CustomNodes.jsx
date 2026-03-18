// Custom node components for different node types
import { Handle, Position } from 'reactflow';

function SchedulerNode({ data }) {
  return (
    <div className="custom-node node-scheduler">
      <Handle type="target" position={Position.Left} />
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
      {data.subtitle && <div className="node-subtitle">{data.subtitle}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ApiNode({ data }) {
  return (
    <div className="custom-node node-api">
      <Handle type="target" position={Position.Left} />
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
      {data.subtitle && <div className="node-subtitle">{data.subtitle}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ProcessorNode({ data }) {
  return (
    <div className="custom-node node-processor">
      <Handle type="target" position={Position.Left} />
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
      {data.subtitle && <div className="node-subtitle">{data.subtitle}</div>}
      {data.badge && <div className="metric-badge">{data.badge}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function DecisionNode({ data }) {
  return (
    <div className="custom-node node-decision">
      <Handle type="target" position={Position.Left} />
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
      {data.subtitle && <div className="node-subtitle">{data.subtitle}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ExecutorNode({ data }) {
  return (
    <div className="custom-node node-executor">
      <Handle type="target" position={Position.Left} />
      <div className="node-label">{data.label}</div>
      <div className="node-title">{data.title}</div>
      {data.subtitle && <div className="node-subtitle">{data.subtitle}</div>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ActionLongNode({ data }) {
  return (
    <div className="node-action node-action-long">
      <Handle type="target" position={Position.Left} />
      <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--accent-lime)', marginBottom: '0.25rem' }}>
        🟢 LONG SIGNAL
      </div>
      <div>{data.subtitle}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ActionSkipNode({ data }) {
  return (
    <div className="node-action node-action-skip">
      <Handle type="target" position={Position.Left} />
      <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-dim)', marginBottom: '0.25rem' }}>
        🔴 SKIP
      </div>
      <div>{data.subtitle}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ActionExecuteNode({ data }) {
  return (
    <div className="node-action" style={{ borderLeft: '3px solid var(--accent-red)' }}>
      <Handle type="target" position={Position.Left} />
      <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
        {data.title}
      </div>
      <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>{data.subtitle}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export const nodeTypes = {
  scheduler: SchedulerNode,
  api: ApiNode,
  processor: ProcessorNode,
  decision: DecisionNode,
  executor: ExecutorNode,
  actionLong: ActionLongNode,
  actionSkip: ActionSkipNode,
  actionExecute: ActionExecuteNode
};
