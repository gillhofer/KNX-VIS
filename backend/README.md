# KNX-VIS Backend

FastAPI backend for the KNX Visual Integration System.

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- pip
- (Optional) knxproj library for .knxprod file parsing

### Installation

```bash
# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Install knxproj (if available)
# pip install xknxproject
```

### Running the Server

```bash
# Start the FastAPI server (recommended)
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Alternative (also works)
python main.py
```

**Note**: The first method (`uvicorn main:app`) is recommended as it handles the reload feature more reliably.

### API Documentation

Once running, access the interactive API docs:
- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc

## 📦 API Endpoints

### Device Management
- `GET /api/devices` - List all loaded devices
- `GET /api/devices/{device_id}` - Get device details
- `POST /api/devices/upload` - Upload and parse .knxprod file

### Connection Validation
- `POST /api/connections/validate` - Validate connection between devices

### Health & Status
- `GET /` - Root endpoint (health check)
- `GET /api/health` - Detailed health check

## 🔧 Configuration

Create a `.env` file for environment variables:

```env
# Server configuration
HOST=0.0.0.0
PORT=8000

# CORS settings
ALLOW_ORIGINS=*

# Development mode
DEBUG=True
```

## 📂 Project Structure

```
backend/
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
├── README.md            # This file
└── (future modules)
```

## 🔄 Integration with Frontend

The backend is designed to work with the React frontend:

1. **Device Loading**: Frontend uploads .knxprod files → Backend parses and returns device data
2. **Connection Validation**: Frontend sends connection requests → Backend validates types and directions
3. **KNX Address Generation**: Backend generates valid KNX addresses for connections

## 🛠️ Development

### Testing

```bash
# Run tests (when implemented)
pytest

# Run with coverage
pytest --cov=backend
```

### Debugging

```bash
# Start with debugpy for VS Code debugging
python -m debugpy --listen 5678 --wait-for-client main.py
```

## 📋 TODO

- [ ] Implement actual knxproj integration
- [ ] Add proper error handling for file parsing
- [ ] Implement device caching
- [ ] Add authentication/authorization
- [ ] Create comprehensive tests
- [ ] Add rate limiting
- [ ] Implement proper logging

## 🤝 Contributing

Contributions are welcome! Please follow the main project's contributing guidelines.

## 📝 License

This project is licensed under the GNU GPL v3 - see the LICENSE file in the parent directory for details.