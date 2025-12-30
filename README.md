# KNX Web GUI - Web-based KNX Parameterization Tool

## Overview

This repository contains the development of a **web-based KNX parameterization tool** with a Node-RED like GUI interface. The goal is to simplify KNX device configuration by abstracting away complex KNX addresses and focusing on visual device connections.

## Project Status

🚀 **Early Development Phase**

- ✅ Project planning completed
- ✅ GUI framework research completed (React Flow selected)
- ⏳ Setting up basic web framework structure
- 📋 Detailed roadmap in [PROJECT_PLAN.md](PROJECT_PLAN.md)

## Key Features (Planned)

### 🎯 Core Concepts
- **Visual Device Connection**: Drag-and-drop interface like Node-RED
- **Abstracted KNX Addresses**: Hide complexity from end users
- **Type-Safe Connections**: Ensure communication object compatibility
- **Simplified Parameterization**: Easier than traditional ETS approach

### 🔧 Technical Features
- **React Flow Integration**: Node-based editor interface
- **knxproj Parser**: Load and parse .knxprod device files
- **Device Visualization**: Custom nodes for different KNX devices
- **Connection Validation**: Type matching for communication objects
- **Configuration Export**: Generate KNX project files

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn
- Python 3.8+ (for knxproj integration)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/knx_web_gui.git
cd knx_web_gui

# Install dependencies (coming soon)
npm install

# Start development server
npm start
```

## Project Structure

```
knx_web_gui/
├── docs/                  # Documentation
├── src/                   # Source code (to be created)
│   ├── components/        # React components
│   ├── utils/             # Utility functions
│   └── App.tsx            # Main application
├── public/                # Public assets
├── .gitignore
├── GUI_FRAMEWORK_RESEARCH.md  # Framework analysis
├── PROJECT_PLAN.md        # Detailed project plan
├── TODO.md                # Task list
└── README.md              # This file
```

## Development Roadmap

### Phase 1: Planning ✅
- [x] Create detailed project plan
- [x] Research GUI frameworks
- [x] Define architecture

### Phase 2: Core Development ⏳
- [ ] Set up React + React Flow project
- [ ] Create custom KNX device nodes
- [ ] Implement connection validation
- [ ] Integrate knxproj parser

### Phase 3: Testing & Refinement
- [ ] Test with MDT devices
- [ ] Improve UI/UX
- [ ] Optimize performance

### Phase 4: Demo & Marketing
- [ ] Create working prototype
- [ ] Prepare marketing materials
- [ ] Write documentation

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for detailed timeline and tasks.

## Technology Stack

### Frontend
- **React** with **TypeScript**
- **React Flow** for node-based editor
- **Vite** or **Create React App** for build system
- **Tailwind CSS** or **Material UI** for styling

### Backend (Planned)
- **FastAPI** or **Node.js** for API
- **knxproj** Python library for device parsing
- **SQLite** or **local storage** for configuration

### Dev Tools
- **ESLint** + **Prettier** for code quality
- **Jest** + **React Testing Library** for tests
- **GitHub Actions** for CI/CD

## Contributing

We welcome contributions! Please see our contributing guidelines (coming soon).

### How to Contribute
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Resources

- [Project Plan](PROJECT_PLAN.md) - Detailed development roadmap
- [GUI Framework Research](GUI_FRAMEWORK_RESEARCH.md) - Framework analysis
- [knxproj Repository](https://github.com/knxproj/knxproj) - KNX project parsing
- [React Flow Documentation](https://reactflow.dev/) - Selected GUI framework

## Contact

For questions or discussions, please open an issue or contact the maintainers.

---

*This project is in early development. Stay tuned for updates!* 🚀