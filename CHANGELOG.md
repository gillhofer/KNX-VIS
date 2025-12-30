# ⚠️ KNX-VIS - Changelog (Brainstorming/Proof-of-Concept)

**IMPORTANT: This changelog documents a brainstorming/proof-of-concept project, not a production-ready tool.**

All notable changes to this project will be documented in this file.

## [Unreleased]

### Features to be Added
- Device library with pre-configured KNX devices
- Project save/load functionality
- knxproj file integration
- Advanced type validation
- Undo/redo support
- Collaboration features

## [0.1.0] - 2025-12-30

### Added
- Initial React + React Flow project setup for KNX-VIS
- Custom KNX device nodes with communication objects
- KNX address generation (1.2.3 format)
- Address reuse for broadcast/multicast connections
- Direction indicators for input/output ports
- Type validation for connections
- Visual distinction between sensor and actuator nodes
- Custom edge component with address display
- Error handling for invalid connections
- Comprehensive documentation for KNX-VIS

### Changed
- Fixed KNX address reuse logic in KNX-VIS
- Improved connection validation
- Enhanced visual feedback
- Corrected communication object directions
- Removed duplicate variable declarations

### Fixed
- TypeScript compilation errors
- KNX address generation logic
- Broadcast connection behavior
- Direction indicator display
- Connection type validation

## [0.0.1] - 2025-12-30

### Added
- Initial KNX-VIS project structure
- Basic React Flow integration
- KNX device node components
- Connection system
- TypeScript configuration
- Project documentation

### Initial Release
- First working KNX-VIS prototype
- Basic KNX device connections
- Visual editor interface
- Foundation for future development

---

## Development Notes

### Versioning
This project uses [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes
- **MINOR**: New features (backwards compatible)
- **PATCH**: Bug fixes (backwards compatible)

### Changelog Format
Based on [Keep a Changelog](https://keepachangelog.com/) format:
- **Added**: New features
- **Changed**: Changes in existing functionality
- **Deprecated**: Soon-to-be removed features
- **Removed**: Removed features
- **Fixed**: Bug fixes
- **Security**: Vulnerability fixes

### Commit Messages
Following [Conventional Commits](https://www.conventionalcommits.org/):
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Test additions/updates
- `chore`: Build process or auxiliary tool changes

---

## Migration Guide

### From 0.0.1 to 0.1.0
No migration needed - initial development phase.

### Future Migrations
Will be documented here when major version changes occur.

---

## Deprecation Schedule

No deprecated features in current version.

---

## Contributing to Changelog

When making changes, please:
1. Update this changelog
2. Follow the format
3. Be descriptive
4. Link to relevant issues/PRs

---

*This changelog will be updated with each release to track the evolution of KNX Web GUI.* 🚀