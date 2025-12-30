#!/usr/bin/env python3
"""
KNX-VIS Backend - FastAPI Server

This backend provides REST API endpoints for:
- Device management (loading .knxprod files)
- Communication object parsing
- KNX configuration generation
- Connection validation
"""

from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional, Any
import os
import sys
import logging
from pathlib import Path

# Add the knxproj library to the path (we'll need to handle this properly)
try:
    # Try to import knxproj - this will need proper installation
    import xknxproject as knxproj
    KNXPROJ_AVAILABLE = True
except ImportError:
    KNXPROJ_AVAILABLE = False
    logging.warning("knxproj library not available - some features will be limited")

# Set up logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("knx-vis-backend")

# Create FastAPI app
app = FastAPI(
    title="KNX-VIS Backend API",
    description="Backend API for KNX Visual Integration System",
    version="0.1.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# CORS configuration - allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Data Models
class DeviceInfo(BaseModel):
    """Information about a KNX device"""
    name: str
    manufacturer: str
    device_type: str
    hardware_version: str
    firmware_version: str
    serial_number: Optional[str] = None
    
class CommunicationObject(BaseModel):
    """KNX communication object"""
    id: str
    name: str
    type: str  # DPT type (e.g., "1.001")
    direction: str  # "input" or "output"
    description: Optional[str] = None
    flags: Optional[Dict[str, Any]] = None
    
class DeviceData(BaseModel):
    """Complete device data including communication objects"""
    info: DeviceInfo
    communication_objects: List[CommunicationObject]
    
class ConnectionRequest(BaseModel):
    """Request to validate a connection between devices"""
    source_device: str
    source_com_object: str
    target_device: str
    target_com_object: str
    
class ConnectionResponse(BaseModel):
    """Response for connection validation"""
    valid: bool
    message: str
    knx_address: Optional[str] = None
    

# In-memory storage for demo purposes (will be replaced with proper database later)
loaded_devices: Dict[str, DeviceData] = {}


@app.get("/")
def root():
    """Root endpoint - health check"""
    return {
        "status": "running",
        "version": "0.1.0",
        "knxproj_available": KNXPROJ_AVAILABLE,
        "loaded_devices": len(loaded_devices)
    }


@app.get("/api/devices")
def list_devices():
    """List all loaded devices"""
    return {
        "devices": list(loaded_devices.keys()),
        "count": len(loaded_devices)
    }


@app.get("/api/devices/{device_id}")
def get_device(device_id: str):
    """Get detailed information about a specific device"""
    if device_id not in loaded_devices:
        raise HTTPException(status_code=404, detail="Device not found")
    
    return loaded_devices[device_id]


@app.post("/api/devices/upload")
def upload_device_file(file: UploadFile = File(...)):
    """Upload and parse a .knxprod file"""
    if not KNXPROJ_AVAILABLE:
        raise HTTPException(
            status_code=503,
            detail="knxproj library not available - cannot parse device files"
        )
    
    # Validate file extension
    if not file.filename.endswith('.knxprod'):
        raise HTTPException(
            status_code=400,
            detail="Only .knxprod files are supported"
        )
    
    try:
        # Save the uploaded file temporarily
        file_path = f"temp_{file.filename}"
        with open(file_path, "wb") as buffer:
            buffer.write(file.file.read())
        
        # Parse the device file using knxproj
        device_data = parse_knxprod_file(file_path)
        
        # Clean up temporary file
        os.remove(file_path)
        
        # Store the device data
        device_id = f"{device_data.info.manufacturer}_{device_data.info.name}".replace(" ", "_")
        loaded_devices[device_id] = device_data
        
        return {
            "status": "success",
            "device_id": device_id,
            "device_info": device_data.info.dict()
        }
        
    except Exception as e:
        logger.error(f"Error parsing device file: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Error parsing device file: {str(e)}"
        )


def parse_knxprod_file(file_path: str) -> DeviceData:
    """
    Parse a .knxprod file using knxproj library
    
    This is a placeholder implementation - will need to be implemented
    based on the actual knxproj API.
    """
    try:
        # This is a mock implementation - actual implementation will use knxproj
        # For now, return demo data similar to what we have in the frontend
        
        # Mock device info
        device_info = DeviceInfo(
            name="MDT Push Button",
            manufacturer="MDT",
            device_type="Sensor",
            hardware_version="V15a",
            firmware_version="1.0.0"
        )
        
        # Mock communication objects
        communication_objects = [
            CommunicationObject(
                id="1",
                name="Button Press",
                type="1.001",
                direction="output",
                description="Main button press event"
            ),
            CommunicationObject(
                id="2",
                name="Status",
                type="1.001",
                direction="input",
                description="Button status feedback"
            )
        ]
        
        return DeviceData(
            info=device_info,
            communication_objects=communication_objects
        )
        
    except Exception as e:
        logger.error(f"Error parsing .knxprod file: {e}")
        raise


@app.post("/api/connections/validate")
def validate_connection(connection: ConnectionRequest):
    """Validate if a connection between two communication objects is valid"""
    
    # Check if both devices exist
    if connection.source_device not in loaded_devices:
        raise HTTPException(status_code=404, detail=f"Source device {connection.source_device} not found")
    
    if connection.target_device not in loaded_devices:
        raise HTTPException(status_code=404, detail=f"Target device {connection.target_device} not found")
    
    # Get the communication objects
    source_device = loaded_devices[connection.source_device]
    target_device = loaded_devices[connection.target_device]
    
    source_com_obj = next((obj for obj in source_device.communication_objects 
                          if obj.id == connection.source_com_object), None)
    target_com_obj = next((obj for obj in target_device.communication_objects 
                          if obj.id == connection.target_com_object), None)
    
    if not source_com_obj or not target_com_obj:
        return ConnectionResponse(
            valid=False,
            message="Communication object not found",
            knx_address=None
        )
    
    # Validate direction - source should be output, target should be input
    if source_com_obj.direction != "output" or target_com_obj.direction != "input":
        return ConnectionResponse(
            valid=False,
            message="Invalid connection direction - source must be output, target must be input",
            knx_address=None
        )
    
    # Validate type compatibility (simple string comparison for now)
    if source_com_obj.type != target_com_obj.type:
        return ConnectionResponse(
            valid=False,
            message=f"Type mismatch: {source_com_obj.type} != {target_com_obj.type}",
            knx_address=None
        )
    
    # If all validations pass, generate a KNX address
    knx_address = generate_knx_address()
    
    return ConnectionResponse(
        valid=True,
        message="Connection is valid",
        knx_address=knx_address
    )


def generate_knx_address() -> str:
    """Generate a random but valid KNX group address"""
    import random
    
    main_group = random.randint(1, 31)  # 1-31
    middle_group = random.randint(0, 7)  # 0-7
    sub_group = random.randint(0, 255)  # 0-255
    
    return f"{main_group}.{middle_group}.{sub_group}"


@app.get("/api/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "backend": "FastAPI",
        "version": "0.1.0",
        "knxproj_available": KNXPROJ_AVAILABLE
    }


if __name__ == "__main__":
    import uvicorn
    
    # Run the FastAPI server
    # Note: For reload to work properly, we need to run this as:
    # uvicorn main:app --host 0.0.0.0 --port 8000 --reload
    uvicorn.run(
        "main:app",  # Pass as import string for reload to work
        host="0.0.0.0",
        port=8000,
        log_level="info",
        reload=True  # Auto-reload for development
    )