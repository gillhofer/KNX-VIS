/**
 * Backend Status Component
 * 
 * Shows the connection status to the backend server
 * Provides visual feedback about backend availability
 */

import React, { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';

const BackendStatus: React.FC = () => {
    const { 
        backendAvailable,
        isCheckingBackend,
        backendError,
        checkHealth
    } = useApi();
    
    const [healthData, setHealthData] = useState<any>(null);
    
    // Debug logging
    useEffect(() => {
        console.log('BackendStatus component rendered');
        console.log('backendAvailable:', backendAvailable);
        console.log('isCheckingBackend:', isCheckingBackend);
        console.log('backendError:', backendError);
    }, [backendAvailable, isCheckingBackend, backendError]);
    
    useEffect(() => {
        if (backendAvailable) {
            checkHealth().then(data => {
                if (data) {
                    setHealthData(data);
                }
            });
        }
    }, [backendAvailable, checkHealth]);
    
    const getStatusColor = () => {
        if (isCheckingBackend) return 'bg-yellow-500';
        if (backendAvailable) return 'bg-green-500';
        if (backendError) return 'bg-red-500';
        return 'bg-gray-500';
    };
    
    const getStatusText = () => {
        if (isCheckingBackend) return 'Checking backend...';
        if (backendAvailable) return 'Backend connected ✅';
        if (backendError) return `Backend error: ${backendError}`;
        return 'Backend not available ⚠️';
    };
    
    return (
        <div className="backend-status fixed bottom-4 right-4 z-50">
            <div className={`status-indicator ${getStatusColor()} text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2`}>
                <div className="w-3 h-3 rounded-full bg-white/50 animate-pulse"></div>
                <span className="font-medium text-sm">{getStatusText()}</span>
                
                {backendAvailable && healthData && (
                    <div className="health-details ml-2 text-xs opacity-80">
                        v{healthData.version} | {healthData.backend}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BackendStatus;