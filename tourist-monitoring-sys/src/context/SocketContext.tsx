import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getSocket, TouristLocationUpdate, EmergencyAlert, AnomalyDetected } from '../services/socket';
import { log } from '../services/logger';

type StreamEvent =
  | { type: 'location'; payload: TouristLocationUpdate }
  | { type: 'sos'; payload: EmergencyAlert }
  | { type: 'anomaly'; payload: AnomalyDetected };

type SocketState = {
  connected: boolean;
  last?: StreamEvent;
};

const Ctx = createContext<SocketState | undefined>(undefined);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const [last, setLast] = useState<StreamEvent>();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const s = getSocket();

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
      log.info('RT: touristLocationUpdate', { touristId: p.touristId, risk: p.riskLevel, lat: p.latitude, lng: p.longitude });
    };
    const onSos = (p: EmergencyAlert) => {
      setLast({ type: 'sos', payload: p });
      log.error('RT: emergencyAlert', { sosId: p.sosId, touristId: p.touristId, severity: p.severity, code: p.emergencyCode });
    };
    const onAnomaly = (p: AnomalyDetected) => {
      setLast({ type: 'anomaly', payload: p });
      log.warn('RT: anomalyDetected', { touristId: p.touristId, risk: p.riskLevel, count: p.anomalies?.length });
    };

    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);
    s.on('touristLocationUpdate', onLoc);
    s.on('emergencyAlert', onSos);
    s.on('anomalyDetected', onAnomaly);

    return () => {
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
      s.off('touristLocationUpdate', onLoc);
      s.off('emergencyAlert', onSos);
      s.off('anomalyDetected', onAnomaly);
    };
  }, []);

  const value = useMemo(() => ({ connected, last }), [connected, last]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export function useSocket() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useSocket must be used within SocketProvider');
  return ctx;
}
