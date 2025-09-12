import React, { useEffect, useMemo, useState } from 'react';
import WebMap from '../maps/WebMap';
import { useSocket } from '../../context/SocketContext';
import { TouristLocationUpdate, EmergencyAlert, AnomalyDetected } from '../../services/socket';
import { log } from '../../services/logger';

type Marker = {
  touristId: string;
  lat: number;
  lng: number;
  risk: 'SAFE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  updatedAt: string;
};

const riskColor: Record<Marker['risk'], string> = {
  SAFE: 'blue',
  LOW: 'green',
  MEDIUM: 'orange',
  HIGH: 'red',
  CRITICAL: 'red'
};

const fallbackCenter = { lat: 20.5937, lng: 78.9629 }; // India centroid

const AuthorityDashboard: React.FC = () => {
  const { connected, last } = useSocket();
  const [markers, setMarkers] = useState<Record<string, Marker>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [alerts, setAlerts] = useState<EmergencyAlert[]>([]);
  const [anom, setAnom] = useState<AnomalyDetected[]>([]);

  useEffect(() => {
    if (!last) return;
    switch (last.type) {
      case 'location': {
        const p = last.payload as TouristLocationUpdate;
        setMarkers(prev => ({
          ...prev,
          [p.touristId]: {
            touristId: p.touristId,
            lat: p.latitude,
            lng: p.longitude,
            risk: (p.riskLevel ?? 'SAFE') as Marker['risk'],
            updatedAt: new Date(p.timestamp).toISOString()
          }
        }));
        if (!selectedId) setSelectedId(p.touristId);
        break;
      }
      case 'sos': {
        const p = last.payload as EmergencyAlert;
        setAlerts(prev => [p, ...prev].slice(0, 20));
        setSelectedId(p.touristId);
        log.error('Authority SOS received', { sosId: p.sosId, touristId: p.touristId, severity: p.severity });
        break;
      }
      case 'anomaly': {
        const p = last.payload as AnomalyDetected;
        setAnom(prev => [p, ...prev].slice(0, 50));
        break;
      }
    }
  }, [last]);

  const center = useMemo(() => {
    if (selectedId && markers[selectedId]) return { lat: markers[selectedId].lat, lng: markers[selectedId].lng };
    const ids = Object.keys(markers);
    if (ids.length) return { lat: markers[ids].lat, lng: markers[ids].lng };
    return fallbackCenter;
  }, [selectedId, markers]);

  const selected = selectedId ? markers[selectedId] : undefined;

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Authority Command Center</h1>
        <span className={`text-sm ${connected ? 'text-green-600' : 'text-red-600'}`}>
          {connected ? 'Live feed connected' : 'Disconnected'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <WebMap center={center} markerColor={selected ? riskColor[selected.risk] : 'blue'} />
        </div>
        <div className="space-y-3">
          <div className="bg-white/80 dark:bg-slate-800 rounded-lg p-3 shadow">
            <div className="font-semibold mb-2">Tracked Tourists ({Object.keys(markers).length})</div>
            <div className="max-h-80 overflow-y-auto space-y-2">
              {Object.values(markers).map(m => (
                <button
                  key={m.touristId}
                  onClick={() => setSelectedId(m.touristId)}
                  className={`w-full text-left p-2 rounded border ${selectedId === m.touristId ? 'border-blue-500 bg-blue-50' : 'border-slate-200'}`}
                >
                  <div className="flex justify-between">
                    <div className="font-mono">{m.touristId}</div>
                    <div className={`text-xs ${m.risk === 'SAFE' ? 'text-green-600' : 'text-red-600'}`}>{m.risk}</div>
                  </div>
                  <div className="text-xs text-slate-500">Updated: {new Date(m.updatedAt).toLocaleString()}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/80 dark:bg-slate-800 rounded-lg p-3 shadow">
            <div className="font-semibold mb-2">Latest SOS</div>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {alerts.map(a => (
                <div key={a.sosId} className="p-2 rounded border border-red-300 bg-red-50">
                  <div className="flex justify-between text-sm">
                    <span className="font-mono">{a.touristId}</span>
                    <span className="font-semibold text-red-700">{a.severity}</span>
                  </div>
                  <div className="text-xs">Code: {a.emergencyCode}</div>
                  <div className="text-xs">Time: {new Date(a.timestamp).toLocaleString()}</div>
                </div>
              ))}
              {!alerts.length && <div className="text-sm text-slate-500">No SOS in feed</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/80 dark:bg-slate-800 rounded-lg p-3 shadow">
        <div className="font-semibold mb-2">Recent Anomalies</div>
        <div className="space-y-2 max-h-56 overflow-y-auto">
          {anom.map((e, idx) => (
            <div key={idx} className="p-2 rounded border border-amber-300 bg-amber-50">
              <div className="flex justify-between text-sm">
                <span className="font-mono">{e.touristId}</span>
                <span className="font-semibold text-amber-700">{e.riskLevel}</span>
              </div>
              <div className="text-xs">{e.anomalies.map(a => a.type).join(', ')}</div>
              <div className="text-xs">At: {new Date(e.timestamp).toLocaleString()}</div>
            </div>
          ))}
          {!anom.length && <div className="text-sm text-slate-500">No anomalies in feed</div>}
        </div>
      </div>
    </div>
  );
};

export default AuthorityDashboard;
