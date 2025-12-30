import React, { useState, useCallback, useEffect } from 'react';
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
import { useApi } from './hooks/useApi';
import BackendStatus from './components/BackendStatus';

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
              <span className="com-object-name">{obj.name}</span>
              <span className="com-object-type">({obj.type})</span>
              {obj.direction === 'output' && (
                <span className="direction-indicator output-indicator" title="Output">↗</span>
              )}
              {obj.direction === 'input' && (
                <span className="direction-indicator input-indicator" title="Input">↘</span>
              )}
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

// Custom Edge Component to display KNX address
const CustomEdge: React.FC<{
  id: string;
  sourceX: number;
  sourceY: number;
  targetX: number;
  targetY: number;
  sourcePosition: Position;
  targetPosition: Position;
  style?: React.CSSProperties;
  data?: any;
  markerEnd?: string;
}> = ({ 
  sourceX, 
  sourceY, 
  targetX, 
  targetY, 
  style = {},
  data,
  markerEnd
}) => {
  const edgePath = `M${sourceX},${sourceY} C${sourceX + 100},${sourceY} ${targetX - 100},${targetY} ${targetX},${targetY}`;
  
  // Calculate position for the address label
  const midX = (sourceX + targetX) / 2;
  const midY = (sourceY + targetY) / 2;
  
  return (
    <>
      <path
        id={`edge-${sourceX}-${sourceY}-${targetX}-${targetY}`}
        style={style}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      {data?.knxAddress && (
        <>
          {/* Background rectangle for better visibility */}
          <rect
            x={midX - 40}
            y={midY - 15}
            width="80"
            height="30"
            rx="4"
            ry="4"
            fill="white"
            stroke="#e5e7eb"
            strokeWidth="1"
          />
          {/* KNX Address text */}
          <text
            x={midX}
            y={midY + 4}
            style={{
              fontSize: '12px',
              fontWeight: '500',
              fill: '#2563eb',
              textAnchor: 'middle',
              pointerEvents: 'none',
              userSelect: 'none'
            }}
          >
            {data.knxAddress}{data.isShared ? ' (Shared)' : ''}
          </text>
        </>
      )}
    </>
  );
};

// Custom node and edge types
const nodeTypes = {
  knxDevice: KnxDeviceNode
};

const edgeTypes = {
  custom: CustomEdge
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
        { id: '1', name: 'Button Press', type: '1.001', direction: 'output' },
        { id: '2', name: 'Status', type: '1.001', direction: 'input' }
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
        { id: '1', name: 'Switch', type: '1.001', direction: 'input' },
        { id: '2', name: 'Feedback', type: '5.001', direction: 'output' }  // Different type for testing
      ]
    }
  },
  {
    id: '3',
    type: 'knxDevice',
    position: { x: 400, y: 300 },
    data: {
      label: 'MDT Actuator 2',
      type: 'Actuator',
      comObjects: [
        { id: '1', name: 'Switch', type: '1.001', direction: 'input' },
        { id: '2', name: 'Feedback', type: '5.001', direction: 'output' }
      ]
    }
  }
];

const initialEdges: Edge[] = [];

const App: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Function to generate a unique KNX address
  const generateKnxAddress = (): string => {
    // Generate a random but valid KNX group address (1.2.3 format)
    const mainGroup = Math.floor(Math.random() * 31) + 1;  // 1-31
    const middleGroup = Math.floor(Math.random() * 7);     // 0-7
    const subGroup = Math.floor(Math.random() * 255);     // 0-255
    
    return `${mainGroup}.${middleGroup}.${subGroup}`;
  };

  const onConnect = useCallback(
    (connection: Connection) => {
      // Validate connection types before allowing
      const sourceNode = nodes.find(n => n.id === connection.source);
      const targetNode = nodes.find(n => n.id === connection.target);

      if (sourceNode && targetNode) {
        // Get the communication object types with proper handle validation
        const sourceHandle = connection.sourceHandle || '0';
        const targetHandle = connection.targetHandle || '0';
        
        // Validate handles are numeric
        const sourceHandleIndex = parseInt(sourceHandle);
        const targetHandleIndex = parseInt(targetHandle);
        
        if (isNaN(sourceHandleIndex) || isNaN(targetHandleIndex)) {
          alert('Invalid connection: Handle indices must be numeric');
          return;
        }

        const sourceComObject = sourceNode.data.comObjects?.[sourceHandleIndex];
        const targetComObject = targetNode.data.comObjects?.[targetHandleIndex];

        // Validate that both communication objects exist and have matching types
        if (sourceComObject && targetComObject) {
          // Check if types match (simple string comparison for now)
          if (sourceComObject.type === targetComObject.type) {
            // Robust address sharing logic
            // Create a consistent source identifier for address sharing
            const sourceIdentifier = `${connection.source}-${sourceHandle}`;

            // Find existing edges from the same source output
            const existingEdgesFromSource = edges.filter(edge => {
              const edgeSourceHandle = edge.sourceHandle || '0';
              return edge.source === connection.source && edgeSourceHandle === sourceHandle;
            });

            let knxAddress;
            let isShared = false;
            
            // If we already have connections from this source output, reuse the address
            if (existingEdgesFromSource.length > 0) {
              // Use the address from the first existing connection
              const firstExistingEdge = existingEdgesFromSource[0];
              if (firstExistingEdge.data?.knxAddress) {
                knxAddress = firstExistingEdge.data.knxAddress;
                isShared = true; // This is a shared connection
              } else {
                // Fallback: generate new address if existing edge has no address
                knxAddress = generateKnxAddress();
              }
            } else {
              // First connection from this source output - generate new address
              knxAddress = generateKnxAddress();
            }
            
            const newEdge = {
              ...connection,
              id: `edge-${connection.source}-${connection.target}-${Date.now()}`,
              type: 'custom',
              data: {
                sourceType: sourceComObject.type,
                targetType: targetComObject.type,
                sourceName: sourceComObject.name,
                targetName: targetComObject.name,
                knxAddress: knxAddress,
                addressType: 'Group Address',
                isShared: isShared  // Mark if this address is shared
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
    [nodes, edges, setEdges]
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
        edgeTypes={edgeTypes}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
      <BackendStatus />
    </div>
  );
};

export default App;