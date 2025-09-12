import React, { useEffect, useMemo, useState } from 'react';
import { useSocket } from '../../context/SocketContext'; // Corrected import
import WebMap from '../maps/WebMap'; // Assuming you have this component

// Define types for our state
type TrackPoint = { lat: number; lng: number; t: string };
type TrackMap = Record<string, TrackPoint[]>;
type LatestMap = Record<string, { lat: number; lng: number }>;

const fallbackCenter = { lat: 20.5937, lng: 78.9629 }; // India center

const PoliceDashboard: React.FC = () => {
  const { connected, last: lastEvent } = useSocket(); // Use the custom hook
  const [latest, setLatest] = useState<LatestMap>({});
  const [tracks, setTracks] = useState<TrackMap>({});
  const [focus, setFocus] = useState<string | null>(null);

  // Function to add a new point to our state
  const pushPoint = (touristId: string, lat: number, lng: number, when: Date = new Date()) => {
    setLatest((prev) => ({ ...prev, [touristId]: { lat, lng } }));
    setTracks((prev) => {
      const arr = prev[touristId] ? [...prev[touristId]] : [];
      arr.unshift({ lat, lng, t: when.toISOString() });
      // Keep only the last 50 points for performance
      return { ...prev, [touristId]: arr.slice(0, 50) };
    });
    // Automatically focus the first tourist that appears
    if (!focus) setFocus(touristId);
  };
  
  // Effect to process incoming events from the socket
  useEffect(() => {
    if (lastEvent?.type === 'location') {
      const { touristId, latitude, longitude } = lastEvent.payload;
      pushPoint(touristId, latitude, longitude);
    }
    // We can also handle 'sos' or 'anomaly' events here later
  }, [lastEvent]);

  // Determine map center based on focused tourist or overall data
  const center = useMemo(() => {
    if (focus && latest[focus]) return latest[focus];
    const ids = Object.keys(latest);
    return ids.length > 0 ? latest[ids[0]] : fallbackCenter;
  }, [focus, latest]);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Police Monitoring Center</h1>
        <div className={`text-sm ${connected ? 'text-green-600' : 'text-red-600'}`}>
          {connected ? '● Live' : '● Disconnected'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           {/* Replace placeholder with the actual WebMap component */}
           <WebMap
              apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
              center={center}
              markers={Object.values(latest)}
            />
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="font-semibold mb-2">Tourists ({Object.keys(latest).length})</div>
            <div className="max-h-80 overflow-y-auto space-y-2">
              {Object.keys(latest).map((id) => {
                // Correctly access the timestamp of the latest point
                const lastT = tracks[id]?.[0]?.t;
                return (
                  <button
                    key={id}
                    onClick={() => setFocus(id)}
                    className={`w-full text-left p-2 rounded border ${
                      focus === id ? 'border-blue-500 bg-blue-50' : 'border-slate-200'
                    }`}
                  >
                    <div className="font-mono">{id}</div>
                    <div className="text-xs text-slate-500">
                      Last Update: {lastT ? new Date(lastT).toLocaleString() : '—'}
                    </div>
                  </button>
                );
              })}
              {!Object.keys(latest).length && (
                <div className="text-sm text-slate-500">Waiting for live locations…</div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="font-semibold mb-2">Active SOS</div>
            <div className="text-sm text-slate-500">No active SOS</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoliceDashboard;