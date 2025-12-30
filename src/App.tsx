import React, { useState, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node
} from 'reactflow';
import 'reactflow/dist/style.css';

// Custom KNX Device Node Component
const KnxDeviceNode: React.FC<{ data: any }> = ({ data }) => {
  return (
    <div className="knx-device-node">
      <div className="device-header">{data.label}</div>
      <div className="device-type">{data.type}</div>
      <div className="communication-objects">
        {data.comObjects?.map((obj: any) => (
          <div key={obj.id} className="com-object">
            {obj.name} ({obj.type})
          </div>
        ))}
      </div>
    </div>
  );
};

// Custom node types
const nodeTypes = {
  knxDevice: KnxDeviceNode
};

// Initial nodes and edges for demo
const initialNodes: Node[] = [
  {
    id: '1',
    type: 'knxDevice',
    position: { x: 100, y: 100 },
    data: {
      label: 'MDT Push Button',
      type: 'Sensor',
      comObjects: [
        { id: '1', name: 'Button Press', type: '1.001' },
        { id: '2', name: 'Status', type: '1.001' }
      ]
    }
  },
  {
    id: '2',
    type: 'knxDevice',
    position: { x: 400, y: 100 },
    data: {
      label: 'MDT Actuator',
      type: 'Actuator',
      comObjects: [
        { id: '1', name: 'Switch', type: '1.001' },
        { id: '2', name: 'Feedback', type: '1.001' }
      ]
    }
  }
];

const initialEdges: Edge[] = [];

const App: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (connection: Connection) => {
      // Validate connection types before allowing
      const sourceNode = nodes.find(n => n.id === connection.source);
      const targetNode = nodes.find(n => n.id === connection.target);

      if (sourceNode && targetNode) {
        // Here you would add actual type validation logic
        // For now, we'll allow all connections
        const newEdge = {
          ...connection,
          id: `edge-${connection.source}-${connection.target}`,
          type: 'default'
        };
        setEdges(prev => addEdge(newEdge, prev));
      }
    },
    [nodes, setEdges]
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

export default App;