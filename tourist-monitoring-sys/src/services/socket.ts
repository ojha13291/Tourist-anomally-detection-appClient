import { io, Socket } from 'socket.io-client';
import { log } from './logger';

export type TouristLocationUpdate = {
  touristId: string;
  latitude: number;
  longitude: number;
  timestamp: string | Date;
  address?: string;
  anomalyDetected?: boolean;
  riskLevel?: 'SAFE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
};

export type EmergencyAlert = {
  sosId: string;
  touristId: string;
  alertType: string;
  severity: string;
  location: { latitude: number; longitude: number };
  timestamp: string | Date;
  emergencyCode: string;
  user?: { name?: string; phone?: string; nationality?: string };
};

export type AnomalyDetected = {
  touristId: string;
  anomalies: Array<{ type: string; severity: string; details?: unknown }>;
  riskLevel: 'SAFE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  location: { latitude: number; longitude: number };
  timestamp: string | Date;
};

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (socket) return socket;
  const url = import.meta.env.VITE_SOCKET_URL;
  if (!url) {
    log.error('VITE_SOCKET_URL missing; cannot initialize Socket.IO', { env: import.meta.env });
    throw new Error('Missing VITE_SOCKET_URL');
  }
  socket = io(url, {
    transports: ['websocket'],
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000
  });

  socket.on('connect', () => log.info('Socket connected', { id: socket?.id }));
  socket.on('disconnect', (reason) => log.warn('Socket disconnected', { reason }));
  socket.on('connect_error', (err) => log.error('Socket connect_error', { message: err.message, cause: err.cause }));
  socket.on('error', (err) => log.error('Socket error', { err }));

  return socket;
}

/* Optional: join a specific tourist room if needed on detail views */
export function joinTouristRoom(touristId: string) {
  try {
    const s = getSocket();
    s.emit('join', touristId);
    log.info('Joined tourist room', { touristId });
  } catch (e) {
    log.error('Failed to join tourist room', { e, touristId });
  }
}
