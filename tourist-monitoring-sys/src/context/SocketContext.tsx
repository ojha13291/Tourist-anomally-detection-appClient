import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getSocket, TouristLocationUpdate, EmergencyAlert, AnomalyDetected } from '../services/socket';
import { log } from '../services/logger';
import { Socket } from 'socket.io-client';
import { AppContext } from './AppContext'; // Import AppContext to access the token

type StreamEvent =
  | { type: 'location'; payload: TouristLocationUpdate }
  | { type: 'sos'; payload: EmergencyAlert }
  | { type: 'anomaly'; payload: AnomalyDetected };

type SocketState = {
  connected: boolean;
  last?: StreamEvent;
  socket: Socket | null; // Expose the socket instance
};

// Renaming Ctx to SocketContext for clarity
export const SocketContext = createContext<SocketState | undefined>(undefined);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token } = useContext(AppContext); // Get the token from AppContext
  const [connected, setConnected] = useState(false);
  const [last, setLast] = useState<StreamEvent>();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // If there's no token (user is logged out), disconnect any existing socket.
    if (!token) {
      if (socketRef.current && socketRef.current.connected) {
        log.info('No token found, disconnecting socket.');
        socketRef.current.disconnect();
      }
      setConnected(false);
      return;
    }

    // When a token is available, get or initialize the socket.
    // The updated getSocket function will handle reconnection with the new token.
    const s = getSocket(token);
    socketRef.current = s;

    // --- Define event handlers ---
    const onConnect = () => {
      setConnected(true);
      log.info('RT connected (SocketProvider)');
    };
    const onDisconnect = (reason: string) => {
      setConnected(false);
      log.warn('RT disconnected (SocketProvider)', { reason });
    };
    const onLoc = (p: TouristLocationUpdate) => {
      setLast({ type: 'location', payload: p });
    };
    const onSos = (p: EmergencyAlert) => {
      setLast({ type: 'sos', payload: p });
    };
    const onAnomaly = (p: AnomalyDetected) => {
      setLast({ type: 'anomaly', payload: p });
    };

    // Clean up existing listeners to prevent duplicates
    s.off('connect', onConnect);
    s.off('disconnect', onDisconnect);
    s.off('touristLocationUpdate', onLoc);
    s.off('emergencyAlert', onSos);
    s.off('anomalyDetected', onAnomaly);

    // Add fresh event listeners
    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);
    s.on('touristLocationUpdate', onLoc);
    s.on('emergencyAlert', onSos);
    s.on('anomalyDetected', onAnomaly);

    // Explicitly connect if not already connected.
    if (!s.connected) {
      s.connect();
    }
    
    // This cleanup function runs when the user logs out (token becomes null)
    return () => {
      log.info('Cleaning up socket listeners due to token change or unmount.');
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
      s.off('touristLocationUpdate', onLoc);
      s.off('emergencyAlert', onSos);
      s.off('anomalyDetected', onAnomaly);
    };
  }, [token]); // This effect now runs automatically whenever the token changes

  const value = useMemo(() => ({ connected, last, socket: socketRef.current }), [connected, last]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used within SocketProvider');
  return ctx;
}