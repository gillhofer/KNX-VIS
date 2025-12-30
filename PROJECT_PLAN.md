# KNX-VIS - KNX Visual Integration System - Project Plan

## Overview
Create a web-based KNX parameterization tool (KNX-VIS) with a Node-RED like GUI that simplifies device configuration by abstracting KNX addresses and focusing on device connections.

## Project Goals
1. **Simplify KNX parameterization** - Make it more accessible than ETS
2. **Abstract KNX addresses** - Hide complexity from end users
3. **Visual connection interface** - Node-RED style drag-and-drop connections
4. **Type-safe connections** - Ensure communication object compatibility
5. **Prototype with MDT devices** - Start with real hardware examples

## Phase 1: Planning & Research (Current Phase)

### Task 1.1: Create Detailed Project Plan ✅ (Completed)
- [x] Define project scope and goals
- [x] Create task breakdown
- [x] Establish priorities
- [x] Research similar tools for inspiration

### Task 1.2: Technical Research ✅ (Completed)
- [x] Research Node-RED like GUI frameworks
- [x] Evaluate backend options
- [x] Investigate knxproj integration
- [x] Select React Flow as GUI framework

### Task 1.3: Architecture Design ✅ (Completed)
- [x] Create system architecture diagram
- [x] Define API endpoints
- [x] Design data flow
- [x] Plan frontend-backend communication

## Phase 2: Core Development

### Task 2.1: Backend Setup
- [ ] Choose and set up web framework
- [ ] Create basic API structure
- [ ] Integrate knxproj parser
- [ ] Implement device loading from .knxprod files

### Task 2.2: Frontend Setup
- [ ] Choose GUI framework
- [ ] Set up basic project structure
- [ ] Create main layout
- [ ] Implement device visualization

### Task 2.3: Connection System
- [ ] Implement drag-and-drop connections
- [ ] Add connection validation (type matching)
- [ ] Create visual feedback for valid/invalid connections
- [ ] Implement connection persistence

### Task 2.4: Device Management
- [ ] Load MDT push button device
- [ ] Load MDT actuator device
- [ ] Parse communication objects
- [ ] Display device properties

## Phase 3: Testing & Refinement

### Task 3.1: Basic Testing
- [ ] Test device loading
- [ ] Test connection creation
- [ ] Test type validation
- [ ] Test visual feedback

### Task 3.2: User Experience
- [ ] Improve connection UI/UX
- [ ] Add tooltips and help
- [ ] Implement error handling
- [ ] Add debugging mode for KNX addresses

### Task 3.3: Performance
- [ ] Test with multiple devices
- [ ] Optimize rendering
- [ ] Test connection complexity

## Phase 4: Demo & Marketing

### Task 4.1: Create Demo Scenario
- [ ] Set up push button → actuator connection
- [ ] Create simple automation example
- [ ] Prepare demo script

### Task 4.2: Documentation
- [ ] Create user guide
- [ ] Write technical documentation
- [ ] Add code comments

### Task 4.3: Marketing Materials
- [ ] Create screenshots
- [ ] Record demo video
- [ ] Write blog post
- [ ] Prepare presentation

## Technical Requirements

### Backend Requirements:
- Parse .knxprod files using knxproj
- Validate communication object types
- Manage device connections
- Generate KNX configuration

### Frontend Requirements:
- Node-RED style interface
- Device visualization
- Connection lines/bands
- Type validation feedback
- Debug mode for KNX addresses

### Device Requirements:
- MDT KP BE 01 Push Button V15a
- MDT KP Schaltaktor AKI V11
- Support for additional devices in future

## Success Criteria

### Minimum Viable Product:
- Load and display 2 MDT devices
- Create visual connections between devices
- Validate communication object types
- Generate basic KNX configuration

### Stretch Goals:
- Support multiple device types
- Advanced connection routing
- Configuration export/import
- Real-time validation
- Undo/redo functionality

## Timeline Estimate

| Phase | Duration | Target Date |
|-------|----------|-------------|
| Phase 1: Planning | 1-2 weeks | [Target Date] |
| Phase 2: Development | 4-6 weeks | [Target Date] |
| Phase 3: Testing | 2-3 weeks | [Target Date] |
| Phase 4: Demo | 1-2 weeks | [Target Date] |

## Resources

### Existing Resources:
- knxproj repository for .knxprod parsing
- MDT device files
- KNX specification knowledge

### Required Resources:
- Web framework documentation
- GUI library tutorials
- KNX device documentation

## Risks & Mitigation

### Technical Risks:
- **knxproj integration issues**: Test early, create fallback
- **GUI performance**: Optimize rendering, test with large datasets
- **Type validation complexity**: Start simple, expand gradually

### Project Risks:
- **Scope creep**: Stick to MVP, document stretch goals separately
- **Framework learning curve**: Allocate extra time for research
- **Device compatibility**: Focus on MDT devices first

## Next Steps

1. ✅ Complete detailed project plan
2. ✅ Research and select GUI framework
3. Set up basic project structure
4. Integrate knxproj parser
5. Create first device visualization

---

*This plan will be updated as the project progresses and more details become available.*