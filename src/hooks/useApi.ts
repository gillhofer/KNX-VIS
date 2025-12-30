/**
 * Custom React Hook for API Integration
 * 
 * Provides easy access to backend API services within React components
 */

import { useState, useEffect, useCallback } from 'react';
import ApiService from '../services/api';

/**
 * Custom hook for backend API integration
 */
export function useApi() {
    const [backendAvailable, setBackendAvailable] = useState<boolean | null>(null);
    const [isCheckingBackend, setIsCheckingBackend] = useState(false);
    const [backendError, setBackendError] = useState<string | null>(null);
    
    /**
     * Check if backend is available on mount
     */
    useEffect(() => {
        const checkBackend = async () => {
            setIsCheckingBackend(true);
            setBackendError(null);
            
            try {
                const available = await ApiService.isBackendAvailable();
                setBackendAvailable(available);
                
                if (!available) {
                    console.warn('Backend server is not available. Using demo data.');
                }
            } catch (error) {
                console.error('Error checking backend:', error);
                setBackendError('Failed to connect to backend server');
                setBackendAvailable(false);
            } finally {
                setIsCheckingBackend(false);
            }
        };
        
        checkBackend();
    }, []);
    
    /**
     * Health check with loading state
     */
    const checkHealth = useCallback(async () => {
        setIsCheckingBackend(true);
        setBackendError(null);
        
        try {
            const response = await ApiService.healthCheck();
            if (response.success && response.data) {
                setBackendAvailable(true);
                return response.data;
            } else {
                setBackendError(response.error || 'Backend health check failed');
                setBackendAvailable(false);
                return null;
            }
        } catch (error) {
            setBackendError('Failed to check backend health');
            setBackendAvailable(false);
            return null;
        } finally {
            setIsCheckingBackend(false);
        }
    }, []);
    
    /**
     * List devices with fallback to demo data
     */
    const listDevices = useCallback(async () => {
        // If backend is available, use API
        if (backendAvailable) {
            const response = await ApiService.listDevices();
            if (response.success && response.data) {
                return response.data;
            }
        }
        
        // Fallback to demo data if backend not available
        console.warn('Using demo device data');
        return {
            devices: ['MDT_Push_Button', 'MDT_Schaltaktor_AKI_V11', 'MDT_Schaltaktor_AKI_V11_2'],
            count: 3
        };
    }, [backendAvailable]);
    
    /**
     * Get device with fallback to demo data
     */
    const getDevice = useCallback(async (deviceId: string) => {
        // If backend is available, try API first
        if (backendAvailable) {
            const response = await ApiService.getDevice(deviceId);
            if (response.success && response.data) {
                return ApiService.convertBackendDeviceToFrontend(response.data);
            }
        }
        
        // Fallback to demo data
        console.warn(`Using demo data for device ${deviceId}`);
        return getDemoDevice(deviceId);
    }, [backendAvailable]);
    
    /**
     * Upload device file
     */
    const uploadDeviceFile = useCallback(async (file: File) => {
        if (!backendAvailable) {
            console.error('Backend not available for file upload');
            return {
                success: false,
                error: 'Backend server is not available'
            };
        }
        
        return await ApiService.uploadDeviceFile(file);
    }, [backendAvailable]);
    
    /**
     * Validate connection with fallback to frontend logic
     */
    const validateConnection = useCallback(async (
        sourceDevice: string,
        sourceComObject: string,
        targetDevice: string,
        targetComObject: string
    ) => {
        // If backend is available, use API validation
        if (backendAvailable) {
            const response = await ApiService.validateConnection(
                sourceDevice, sourceComObject, targetDevice, targetComObject
            );
            
            if (response.success && response.data) {
                return response.data;
            }
        }
        
        // Fallback to frontend validation logic
        console.warn('Using frontend validation logic');
        return frontendValidateConnection(sourceDevice, sourceComObject, targetDevice, targetComObject);
    }, [backendAvailable]);
    
    return {
        backendAvailable,
        isCheckingBackend,
        backendError,
        checkHealth,
        listDevices,
        getDevice,
        uploadDeviceFile,
        validateConnection
    };
}

/**
 * Demo device data - fallback when backend is not available
 */
function getDemoDevice(deviceId: string): any {
    const demoDevices: Record<string, any> = {
        'MDT_Push_Button': {
            id: 'MDT_Push_Button',
            type: 'knxDevice',
            position: { x: 100, y: 100 },
            data: {
                label: 'MDT Push Button',
                type: 'Sensor',
                manufacturer: 'MDT',
                comObjects: [
                    { id: '1', name: 'Button Press', type: '1.001', direction: 'output' },
                    { id: '2', name: 'Status', type: '1.001', direction: 'input' }
                ]
            }
        },
        'MDT_Schaltaktor_AKI_V11': {
            id: 'MDT_Schaltaktor_AKI_V11',
            type: 'knxDevice',
            position: { x: 400, y: 100 },
            data: {
                label: 'MDT Actuator',
                type: 'Actuator',
                manufacturer: 'MDT',
                comObjects: [
                    { id: '1', name: 'Switch', type: '1.001', direction: 'input' },
                    { id: '2', name: 'Feedback', type: '5.001', direction: 'output' }
                ]
            }
        },
        'MDT_Schaltaktor_AKI_V11_2': {
            id: 'MDT_Schaltaktor_AKI_V11_2',
            type: 'knxDevice',
            position: { x: 400, y: 300 },
            data: {
                label: 'MDT Actuator 2',
                type: 'Actuator',
                manufacturer: 'MDT',
                comObjects: [
                    { id: '1', name: 'Switch', type: '1.001', direction: 'input' },
                    { id: '2', name: 'Feedback', type: '5.001', direction: 'output' }
                ]
            }
        }
    };
    
    return demoDevices[deviceId] || demoDevices['MDT_Push_Button'];
}

/**
 * Frontend validation logic - fallback when backend is not available
 */
function frontendValidateConnection(
    sourceDevice: string,
    sourceComObject: string,
    targetDevice: string,
    targetComObject: string
): { valid: boolean; message: string; knx_address?: string } {
    // This is the same logic currently in App.tsx
    // We'll keep it here as fallback
    
    // For demo purposes, we'll assume some basic validation
    // In a real implementation, this would be more sophisticated
    
    // Check if we're connecting compatible types (simplified)
    const sourceType = sourceComObject.endsWith('1') ? '1.001' : '5.001';
    const targetType = targetComObject.endsWith('1') ? '1.001' : '5.001';
    
    if (sourceType === targetType) {
        // Generate a demo KNX address
        const mainGroup = Math.floor(Math.random() * 31) + 1;
        const middleGroup = Math.floor(Math.random() * 7);
        const subGroup = Math.floor(Math.random() * 255);
        
        return {
            valid: true,
            message: 'Connection is valid',
            knx_address: `${mainGroup}.${middleGroup}.${subGroup}`
        };
    } else {
        return {
            valid: false,
            message: `Type mismatch: ${sourceType} != ${targetType}`
        };
    }
}