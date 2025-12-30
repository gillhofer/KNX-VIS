# GUI Framework Research for KNX Parameterization Tool

## Overview
Researching Node-RED like GUI frameworks for creating a visual KNX device connection interface.

## Requirements Analysis

### Must-Have Features:
- ✅ Drag-and-drop node connections
- ✅ Visual connection lines/bands
- ✅ Node/device visualization
- ✅ Connection validation feedback
- ✅ Custom node types and properties
- ✅ Zoom/pan functionality
- ✅ Event handling for connections

### Nice-to-Have Features:
- 🟡 Undo/redo functionality
- 🟡 Multiple connection types
- 🟡 Automatic layout/routing
- 🟡 Custom styling and theming
- 🟡 Performance optimization for many nodes

## Framework Options

### 1. React Flow (reactflow.dev)

**Type**: React library
**License**: MIT
**GitHub Stars**: 12k+
**Last Update**: Active (2023)

**Pros**:
- ✅ Excellent documentation and examples
- ✅ Highly customizable nodes and edges
- ✅ Built-in zoom/pan functionality
- ✅ Good performance with many nodes
- ✅ Active community and ecosystem
- ✅ TypeScript support
- ✅ Mobile-friendly

**Cons**:
- ❌ Requires React knowledge
- ❌ Larger bundle size
- ❌ Learning curve for advanced features

**Suitability**: ⭐⭐⭐⭐⭐ (Excellent fit)

**Example Use Case**: Perfect for our KNX device connection interface with custom node types for different device categories.

### 2. GoJS (gojs.net)

**Type**: JavaScript library
**License**: Commercial (free for non-commercial)
**GitHub Stars**: 1.5k

**Pros**:
- ✅ Very mature and feature-rich
- ✅ Excellent performance
- ✅ Advanced layout algorithms
- ✅ Comprehensive documentation
- ✅ Many built-in node templates

**Cons**:
- ❌ Commercial license required for production
- ❌ Steeper learning curve
- ❌ Larger library size
- ❌ Less modern API design

**Suitability**: ⭐⭐⭐⭐ (Good but licensing concern)

### 3. JointJS (jointjs.com)

**Type**: JavaScript library
**License**: Commercial (free trial)
**GitHub Stars**: 2.5k

**Pros**:
- ✅ Professional-grade diagrams
- ✅ SVG-based rendering
- ✅ Good performance
- ✅ Extensive documentation
- ✅ Many plugins available

**Cons**:
- ❌ Commercial license required
- ❌ Complex API
- ❌ Steeper learning curve
- ❌ Less modern development approach

**Suitability**: ⭐⭐⭐ (Licensing issue for open source)

### 4. Vue Flow (vueflow.dev)

**Type**: Vue.js library
**License**: MIT
**GitHub Stars**: 2k+

**Pros**:
- ✅ Vue.js integration
- ✅ Lightweight and fast
- ✅ Good documentation
- ✅ Customizable nodes and edges
- ✅ Zoom/pan support

**Cons**:
- ❌ Smaller ecosystem than React Flow
- ❌ Less mature
- ❌ Fewer examples available
- ❌ Vue.js specific

**Suitability**: ⭐⭐⭐⭐ (Good if using Vue)

### 5. Drawflow (drawflow.dev)

**Type**: Vanilla JavaScript
**License**: MIT
**GitHub Stars**: 1.5k

**Pros**:
- ✅ No framework dependency
- ✅ Lightweight
- ✅ Simple API
- ✅ Good for quick prototyping

**Cons**:
- ❌ Less polished
- ❌ Limited features
- ❌ Smaller community
- ❌ Less documentation
- ❌ Performance issues with many nodes

**Suitability**: ⭐⭐ (Too basic for our needs)

### 6. Cytoscape.js (cytoscape.org)

**Type**: Graph theory library
**License**: MIT
**GitHub Stars**: 10k+

**Pros**:
- ✅ Very mature and stable
- ✅ Excellent performance
- ✅ Advanced graph algorithms
- ✅ Large ecosystem
- ✅ Good documentation

**Cons**:
- ❌ More complex API
- ❌ Not specifically designed for node editors
- ❌ Steeper learning curve
- ❌ Less "Node-RED like" out of the box

**Suitability**: ⭐⭐⭐ (Good but not ideal)

## Framework Comparison Table

| Framework | License | Ecosystem | Learning Curve | Performance | Customization | Suitability |
|-----------|---------|-----------|----------------|-------------|---------------|--------------|
| React Flow | MIT | Excellent | Medium | Very Good | Excellent | ⭐⭐⭐⭐⭐ |
| GoJS | Commercial | Good | High | Excellent | Excellent | ⭐⭐⭐⭐ |
| JointJS | Commercial | Good | High | Excellent | Excellent | ⭐⭐⭐ |
| Vue Flow | MIT | Good | Medium | Good | Good | ⭐⭐⭐⭐ |
| Drawflow | MIT | Limited | Low | Fair | Limited | ⭐⭐ |
| Cytoscape | MIT | Excellent | High | Excellent | Good | ⭐⭐⭐ |

## Recommendation

### 🏆 **Top Recommendation: React Flow**

**Why React Flow?**
1. **Open Source (MIT License)**: Perfect for our project
2. **Excellent Documentation**: Easy to get started
3. **Active Community**: Good support and resources
4. **Performance**: Handles many nodes well
5. **Customization**: Perfect for our KNX device types
6. **Modern Approach**: Uses React (popular and well-supported)
7. **Extensible**: Can add custom features as needed

### Implementation Approach:

```javascript
// Example React Flow implementation structure
import ReactFlow, { Controls, Background } from 'reactflow';
import 'reactflow/dist/style.css';

// Custom KNX Device Node
const KnxDeviceNode = ({ data }) => {
  return (
    <div className="knx-device-node">
      <div className="device-header">{data.label}</div>
      <div className="device-type">{data.type}</div>
      <div className="communication-objects">
        {data.comObjects.map(obj => (
          <div key={obj.id} className="com-object">
            {obj.name} ({obj.type})
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Component
function KnxEditor() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onConnect = (connection) => {
    // Validate connection types
    const sourceNode = nodes.find(n => n.id === connection.source);
    const targetNode = nodes.find(n => n.id === connection.target);
    
    if (isValidConnection(sourceNode, targetNode)) {
      setEdges(prev => [...prev, connection]);
    } else {
      showError("Invalid connection type!");
    }
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onConnect={onConnect}
        nodeTypes={{ knxDevice: KnxDeviceNode }}
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
```

## Alternative Options

### If React is not preferred:
- **Vue Flow**: If using Vue.js ecosystem
- **Svelte Flow**: For Svelte applications
- **Custom Cytoscape**: If need advanced graph features

### If licensing is not an issue:
- **GoJS**: Most mature commercial option
- **JointJS**: Good alternative with plugins

## Next Steps for React Flow Implementation

1. **Set up React project**:
   ```bash
   npx create-react-app knx-gui --template typescript
   cd knx-gui
   npm install reactflow
   ```

2. **Create basic editor structure**:
   - Main editor component
   - Custom KNX device nodes
   - Connection validation logic
   - Type matching system

3. **Integrate with backend**:
   - Load devices from knxproj parser
   - Save/load configurations
   - Export KNX project files

4. **Add advanced features**:
   - Undo/redo functionality
   - Device search/filter
   - Configuration templates
   - Debug mode for KNX addresses

## Conclusion

**React Flow** is the best choice for our KNX parameterization tool due to its open-source license, excellent documentation, active community, and perfect fit for our Node-RED like interface requirements. It provides the right balance between ease of use and customization capabilities needed for our project.

The next step would be to set up a basic React project with React Flow and start implementing the core editor functionality.