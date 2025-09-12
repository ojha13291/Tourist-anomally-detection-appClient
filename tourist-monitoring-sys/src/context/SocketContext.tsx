import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getSocket, TouristLocationUpdate, EmergencyAlert, AnomalyDetected } from '../services/socket';
import { log } from '../services/logger';
import { Socket } from 'socket.io-client';
// CHANGE: Import the correct 'useApp' hook instead of 'AppContext'
import { useApp } from './AppContext'; 

type StreamEvent =
  | { type: 'location'; payload: TouristLocationUpdate }
  | { type: 'sos'; payload: EmergencyAlert }
  | { type: 'anomaly'; payload: AnomalyDetected };

type SocketState = {
  connected: boolean;
  last?: StreamEvent;
  socket: Socket | null;
};

export const SocketContext = createContext<SocketState | undefined>(undefined);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // CHANGE: Call the useApp() hook to get the token
  const { token } = useApp(); 
  const [connected, setConnected] = useState(false);
  const [last, setLast] = useState<StreamEvent>();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!token) {
      if (socketRef.current && socketRef.current.connected) {
        log.info('No token found, disconnecting socket.');
        socketRef.current.disconnect();
      }
      setConnected(false);
      return;
    }

    const s = getSocket(token);
    socketRef.current = s;

    const onConnect = () => {
      setConnected(true);
      log.info('RT connected (SocketProvider)');
    };
    const onDisconnect = (reason: string) => {
      setConnected(false);
      log.warn('RT disconnected (SocketProvider)', { reason });
    };
    const onLoc = (p: TouristLocationUpdate) => setLast({ type: 'location', payload: p });
    const onSos = (p: EmergencyAlert) => setLast({ type: 'sos', payload: p });
    const onAnomaly = (p: AnomalyDetected) => setLast({ type: 'anomaly', payload: p });

    s.off('connect', onConnect);
    s.off('disconnect', onDisconnect);
    s.off('touristLocationUpdate', onLoc);
    s.off('emergencyAlert', onSos);
    s.off('anomalyDetected', onAnomaly);

    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);
    s.on('touristLocationUpdate', onLoc);
    s.on('emergencyAlert', onSos);
    s.on('anomalyDetected', onAnomaly);

    if (!s.connected) {
      s.connect();
    }
    
    return () => {
      log.info('Cleaning up socket listeners due to token change or unmount.');
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
      s.off('touristLocationUpdate', onLoc);
      s.off('emergencyAlert', onSos);
      s.off('anomalyDetected', onAnomaly);
    };
  }, [token]);

  const value = useMemo(() => ({ connected, last, socket: socketRef.current }), [connected, last]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used within SocketProvider');
  return ctx;
}

