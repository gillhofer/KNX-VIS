import React, { useState, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  Handle,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';

// Custom KNX Device Node Component
const KnxDeviceNode: React.FC<{ data: any }> = ({ data }) => {
  return (
    <div className="knx-device-node">
      <div className="device-header">{data.label}</div>
      <div className="device-type">{data.type}</div>
      <div className="communication-objects">
        {data.comObjects?.map((obj: any, index: number) => (
          <div key={obj.id} className="com-object" style={{ position: 'relative' }}>
            <div className="com-object-info">
              {obj.name} ({obj.type})
            </div>
            {/* Add proper React Flow handles for each communication object */}
            {data.type === 'Sensor' ? (
              <Handle
                type="source"
                position={Position.Right}
                id={index.toString()}
                style={{ 
                  top: `${20 + index * 25}px`,
                  background: '#3b82f6',
                  width: '12px',
                  height: '12px',
                  border: '2px solid white'
                }}
              />
            ) : (
              <Handle
                type="target"
                position={Position.Left}
                id={index.toString()}
                style={{ 
                  top: `${20 + index * 25}px`,
                  background: '#10b981',
                  width: '12px',
                  height: '12px',
                  border: '2px solid white'
                }}
              />
            )}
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
        { id: '2', name: 'Feedback', type: '5.001' }  // Different type for testing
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
        // Get the communication object types
        const sourceComObject = sourceNode.data.comObjects?.[parseInt(connection.sourceHandle || '0')];
        const targetComObject = targetNode.data.comObjects?.[parseInt(connection.targetHandle || '0')];

        // Validate that both communication objects exist and have matching types
        if (sourceComObject && targetComObject) {
          // Check if types match (simple string comparison for now)
          if (sourceComObject.type === targetComObject.type) {
            const newEdge = {
              ...connection,
              id: `edge-${connection.source}-${connection.target}-${Date.now()}`,
              type: 'default',
              data: {
                sourceType: sourceComObject.type,
                targetType: targetComObject.type,
                sourceName: sourceComObject.name,
                targetName: targetComObject.name
              }
            };
            setEdges(prev => addEdge(newEdge, prev));
            return;
          } else {
            // Types don't match - show error
            alert(`Cannot connect: Type mismatch! ${sourceComObject.type} ≠ ${targetComObject.type}`);
            return;
          }
        }
      }
      
      // If we get here, connection was invalid
      alert('Invalid connection: Could not find communication objects');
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