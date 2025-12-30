/**
 * KNX-VIS API Service
 * 
 * Service layer for communicating with the FastAPI backend
 * Handles all API calls and data transformation
 */

// Base API URL - will be configurable in production
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';

/**
 * API Response wrapper with error handling
 */
class ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    statusCode?: number;
    
    constructor(success: boolean, data?: T, error?: string, statusCode?: number) {
        this.success = success;
        this.data = data;
        this.error = error;
        this.statusCode = statusCode;
    }
}

/**
 * API Service Class
 */
export class ApiService {
    
    /**
     * Health check - verify backend is running
     */
    static async healthCheck(): Promise<ApiResponse<{status: string, backend: string} | undefined>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/health`);
            
            if (!response.ok) {
                return new ApiResponse(false, undefined, `HTTP error! status: ${response.status}`, response.status);
            }
            
            const data = await response.json();
            return new ApiResponse(true, data);
        } catch (error) {
            console.error('Health check failed:', error);
            return new ApiResponse(false, undefined, 'Failed to connect to backend server');
        }
    }
    
    /**
     * List all loaded devices
     */
    static async listDevices(): Promise<ApiResponse<{devices: string[], count: number} | undefined>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/devices`);
            
            if (!response.ok) {
                return new ApiResponse(false, undefined, `HTTP error! status: ${response.status}`, response.status);
            }
            
            const data = await response.json();
            return new ApiResponse(true, data);
        } catch (error) {
            console.error('Failed to list devices:', error);
            return new ApiResponse(false, undefined, 'Failed to fetch devices');
        }
    }
    
    /**
     * Get detailed device information
     */
    static async getDevice(deviceId: string): Promise<ApiResponse<any | undefined>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/devices/${encodeURIComponent(deviceId)}`);
            
            if (!response.ok) {
                if (response.status === 404) {
                    return new ApiResponse(false, undefined, 'Device not found', 404);
                }
                return new ApiResponse(false, undefined, `HTTP error! status: ${response.status}`, response.status);
            }
            
            const data = await response.json();
            return new ApiResponse(true, data);
        } catch (error) {
            console.error(`Failed to get device ${deviceId}:`, error);
            return new ApiResponse(false, undefined, 'Failed to fetch device data');
        }
    }
    
    /**
     * Upload and parse a .knxprod file
     */
    static async uploadDeviceFile(file: File): Promise<ApiResponse<{
        status: string;
        device_id: string;
        device_info: any;
    } | undefined>> {
        try {
            const formData = new FormData();
            formData.append('file', file);
            
            const response = await fetch(`${API_BASE_URL}/api/devices/upload`, {
                method: 'POST',
                body: formData
                // Note: Don't set Content-Type header - browser will set it with boundary
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMessage = errorData.detail || `HTTP error! status: ${response.status}`;
                return new ApiResponse(false, undefined, errorMessage, response.status);
            }
            
            const data = await response.json();
            return new ApiResponse(true, data);
        } catch (error) {
            console.error('Failed to upload device file:', error);
            return new ApiResponse(false, undefined, 'Failed to upload device file');
        }
    }
    
    /**
     * Validate a connection between two devices
     */
    static async validateConnection(
        sourceDevice: string,
        sourceComObject: string,
        targetDevice: string,
        targetComObject: string
    ): Promise<ApiResponse<{
        valid: boolean;
        message: string;
        knx_address?: string;
    } | undefined>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/connections/validate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    source_device: sourceDevice,
                    source_com_object: sourceComObject,
                    target_device: targetDevice,
                    target_com_object: targetComObject
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMessage = errorData.detail || `HTTP error! status: ${response.status}`;
                return new ApiResponse(false, undefined, errorMessage, response.status);
            }
            
            const data = await response.json();
            return new ApiResponse(true, data);
        } catch (error) {
            console.error('Failed to validate connection:', error);
            return new ApiResponse(false, undefined, 'Failed to validate connection');
        }
    }
    
    /**
     * Convert backend device data to frontend format
     * This transforms the API response into the format expected by our React components
     */
    static convertBackendDeviceToFrontend(deviceData: any): any {
        if (!deviceData || !deviceData.info || !deviceData.communication_objects) {
            console.warn('Invalid device data format:', deviceData);
            return null;
        }
        
        // Convert backend format to frontend format
        return {
            id: deviceData.info.manufacturer + '_' + deviceData.info.name,
            type: 'knxDevice',
            position: { x: 100, y: 100 }, // Default position
            data: {
                label: deviceData.info.name,
                type: deviceData.info.device_type,
                manufacturer: deviceData.info.manufacturer,
                comObjects: deviceData.communication_objects.map((comObj: any) => ({
                    id: comObj.id,
                    name: comObj.name,
                    type: comObj.type,
                    direction: comObj.direction,
                    description: comObj.description || ''
                }))
            }
        };
    }
    
    /**
     * Check if backend is available
     * Use this to determine if we should use API or fallback to demo data
     */
    static async isBackendAvailable(): Promise<boolean> {
        try {
            // Quick health check with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 1000); // 1 second timeout
            
            const response = await fetch(`${API_BASE_URL}/api/health`, {
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            return response.ok;
        } catch (error) {
            return false;
        }
    }
}

// Export for easier usage
export default ApiService;