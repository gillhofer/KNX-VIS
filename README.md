# ⚠️ KNX-VIS - KNX Visual Integration System 

**⚠️ IMPORTANT: This is a Mistral Vibe-coded brainstorming project, NOT a working KNX parameterization tool!**

---

## ⚠️ Current State: Brainstorming/Proof-of-Concept

**KNX-VIS (KNX Visual Integration System)** is currently a **vibe-coded brainstorming project** and **proof-of-concept** for a web-based KNX visualization tool. This is NOT a fully functional KNX parameterization system.

### ❗ Important Limitations:
- **NO actual parameterization** is possible
- **NO device configuration** can be saved or loaded
- **NO knxproj integration** exists yet
- **Visual demonstration only** - shows concepts but lacks real functionality
- **Brainstorming tool** - explores UI/UX ideas for KNX visualization

### 🎯 Future Goals (Not Yet Implemented):
- ⏳ **Visual Device Configuration**: Drag-and-drop interface for connecting KNX devices
- ⏳ **Abstracted KNX Addresses**: Hide complexity while maintaining proper KNX behavior
- ⏳ **Type-Safe Connections**: Ensure communication object compatibility
- ⏳ **Broadcast Support**: Multiple actuators can listen to the same group address
- ⏳ **Simplified Workflow**: Easier than traditional ETS parameterization

## ⚠️ What This Actually Is

This is a **Mistral Vibe-coded brainstorming project** that demonstrates:
- Visual concepts for KNX device connections
- KNX address management ideas
- Communication object visualization
- Broadcast/multicast patterns
- UI/UX exploration for KNX tools

**This is NOT a working KNX parameterization tool.** It's a visual exploration of what could be built.
=======
## 🎯 Project Goal

**KNX-VIS (KNX Visual Integration System)** is a web-based tool for simplifying KNX device parameterization using a Node-RED like visual interface. The goal is to make KNX configuration more accessible by abstracting away complex KNX addresses and focusing on device connections.

### Key Objectives:
- ✅ **Visual Device Configuration**: Drag-and-drop interface for connecting KNX devices
- ✅ **Abstracted KNX Addresses**: Hide complexity while maintaining proper KNX behavior
- ✅ **Type-Safe Connections**: Ensure communication object compatibility
- ✅ **Broadcast Support**: Multiple actuators can listen to the same group address
- ✅ **Simplified Workflow**: Easier than traditional ETS parameterization

## 🚀 Getting Started

### Prerequisites

**Frontend:**
- Node.js (v16+ recommended)
- npm or yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

**Backend:**
- Python 3.9+
- pip
- Virtual environment (recommended)

### Installation

#### Frontend Setup

```bash
# Clone the repository (if not already cloned)
git clone https://github.com/your-repo/knx-vis.git
cd knx-vis

# Install frontend dependencies
npm install

# Start development server
npm start
```

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate  # Windows

# Install backend dependencies
pip install -r requirements.txt

# Start FastAPI server
python main.py
```

### Running the Complete System

1. **Terminal 1**: Start backend server (`cd backend && python main.py`)
2. **Terminal 2**: Start frontend server (`npm start`)
3. **Browser**: Open http://localhost:3000
4. **API Docs**: http://localhost:8000/api/docs

### Running the Application

1. **Development Mode**:
   ```bash
   npm start
   ```
   - Runs on `http://localhost:3000`
   - Hot reloading enabled
   - Development tools available

2. **Production Build**:
   ```bash
   npm run build
   npm run serve
   ```
   - Optimized for production
   - Minified assets
   - Ready for deployment

## 📋 Features

### ✅ Implemented Features

#### 1. **Visual Device Editor**
- Node-based interface using React Flow
- Custom KNX device nodes with communication objects
- Drag-and-drop connections between devices
- Zoom/pan functionality for large projects

#### 2. **KNX Address Management**
- Automatic KNX group address generation (1.2.3 format)
- Address reuse for broadcast connections
- Visual display of addresses on connection lines
- Proper KNX address validation

#### 3. **Communication Object System**
- Input/Output port distinction with visual indicators
- Type validation for connections
- Direction indicators (↗ output, ↘ input)
- Multiple communication objects per device

#### 4. **Broadcast/Multicast Support**
- Multiple actuators can listen to the same group address
- Shared address visualization with "(Shared)" label
- Proper KNX multicast behavior
- Address reuse for same-source connections

#### 5. **Connection Validation**
- Type matching between communication objects
- Error messages for invalid connections
- Visual feedback for connection status
- Proper KNX data type validation

### 📌 Planned Features

- [ ] **Device Library**: Pre-configured KNX device templates
- [ ] **Project Save/Load**: Import/export configurations
- [ ] **knxproj Integration**: Load devices from .knxprod files
- [ ] **Advanced Validation**: Comprehensive type checking
- [ ] **Undo/Redo**: Full history support
- [ ] **Collaboration**: Multi-user editing

## 🎨 User Interface

### Main Components

1. **Device Nodes**:
   - Sensor nodes (output ports)
   - Actuator nodes (input ports)
   - Custom styling with direction indicators

2. **Connections**:
   - Curved lines between devices
   - KNX address display on connections
   - Broadcast indication for shared addresses

3. **Controls**:
   - Zoom in/out
   - Pan navigation
   - Fit view

### Visual Elements

```
[ MDT Push Button ]       [ MDT Actuator 1 ]
┌─────────────────┐       ┌─────────────────┐
│ Button Press 1.001 [↗] ●────→ Switch 1.001 [↘] ○ │
│ Status      1.001 [↘]       Feedback 5.001 [↗] │
└─────────────────┘       └─────────────────┘
          [ 3.1.47 ]          ← KNX Group Address

[ MDT Actuator 2 ]
┌─────────────────┐
│ Switch      1.001 [↘] ○ │  ← Same address (Broadcast)
│ Feedback    5.001 [↗]   │
└─────────────────┘
          [ 3.1.47 (Shared) ]
```

### 📸 Screenshot

![KNX-VIS Screenshot](Bildschirmfoto%20vom%202025-12-30%2014-30-08.png)

*Actual working screenshot showing address sharing in action - Button Press connected to two Actuator Switches with shared KNX address 3.1.47*

**Screenshot Details:**
- Shows KNX-VIS working interface
- Demonstrates address sharing (both connections use 3.1.47)
- Visualizes broadcast/multicast behavior
- Displays direction indicators (↗ output, ↘ input)

## ✅ Working Features

### Address Sharing (Now Fixed!)
- ✅ Multiple actuators can listen to the same group address
- ✅ First connection generates new address
- ✅ Subsequent connections reuse existing address
- ✅ Visual indication with "(Shared)" label
- ✅ Proper KNX broadcast/multicast behavior

### Example Working Scenario
```
Connection 1: Button Press → Actuator 1 Switch
  → Address: 3.1.47 (new)

Connection 2: Button Press → Actuator 2 Switch
  → Address: 3.1.47 (shared) ✅
```

## 🔧 Technical Implementation

### Technology Stack

- **Frontend**: React 18 + TypeScript
- **UI Library**: React Flow (node-based editor)
- **Styling**: Tailwind CSS + Custom CSS
- **Build**: Vite / Create React App
- **Type Safety**: TypeScript throughout

### Architecture

```
src/
├── components/       # React components
├── utils/            # Utility functions
├── App.tsx           # Main application
├── index.tsx         # Entry point
└── index.css         # Global styles
```

### Key Algorithms

1. **KNX Address Generation**:
   - Main Group: 1-31
   - Middle Group: 0-7
   - Sub Group: 0-255
   - Format: `main.middle.sub`

2. **Address Reuse**:
   - Check existing connections from same source
   - Reuse address for broadcast scenarios
   - Mark as "Shared" for visualization

3. **Type Validation**:
   - Compare communication object types
   - Allow only matching types
   - Provide clear error messages

## 📚 KNX Concepts

### Group Addresses
- **Format**: `1.2.3` (main.middle.sub)
- **Purpose**: Identify communication channels
- **Behavior**: Multiple devices can listen to same address (broadcast)

### Communication Objects
- **Input**: Receiving data (↘ red indicator)
- **Output**: Sending data (↗ green indicator)
- **Types**: DPT formats (1.001, 5.001, etc.)

### Broadcast/Multicast
- One sensor → Multiple actuators
- Same group address for all
- All receivers get the same command

## 📋 Development

### Project Structure

```bash
knx-vis/
├── public/               # Static assets
├── src/                  # Source code
│   ├── components/       # React components
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Main application
│   ├── index.tsx         # Entry point
│   └── index.css         # Styles
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── README.md             # Documentation
├── CHANGELOG.md          # Version history
└── LICENSE               # GPL License
```

### Available Scripts

- `npm start`: Start development server
- `npm run build`: Create production build
- `npm test`: Run tests
- `npm run lint`: Lint code
- `npm run format`: Format code

### Development Workflow

1. **Feature Branches**: Create branches for new features
2. **Commit Messages**: Follow conventional commits
3. **Pull Requests**: Review before merging to main
4. **Testing**: Test all changes thoroughly
5. **Documentation**: Update docs with changes

## 📄 License

This project is licensed under the **GNU General Public License v3.0** - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch**
3. **Commit your changes**
4. **Push to your branch**
5. **Open a pull request**

### Contribution Guidelines

- Follow the existing code style
- Write clear commit messages
- Include tests for new features
- Update documentation
- Respect the GPL license

## 📞 Contact

For questions or discussions, please open an issue or contact the maintainers.

## 🔗 Resources

- [KNX Association](https://www.knx.org)
- [React Flow Documentation](https://reactflow.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)

---

*KNX Web GUI is a work in progress. Stay tuned for updates as we continue to improve the KNX parameterization experience!* 🚀