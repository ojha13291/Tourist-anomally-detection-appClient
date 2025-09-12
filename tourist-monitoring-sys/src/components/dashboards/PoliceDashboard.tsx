import React, { useEffect, useMemo, useState } from 'react';

type TrackPoint = { lat: number; lng: number; t: string };
type TrackMap = Record<string, TrackPoint[]>;
type LatestMap = Record<string, { lat: number; lng: number }>;

const fallbackCenter = { lat: 20.5937, lng: 78.9629 };

const PoliceDashboard: React.FC = () => {
  const [latest, setLatest] = useState<LatestMap>({});
  const [tracks, setTracks] = useState<TrackMap>({});
  const [focus, setFocus] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(latest).length > 0) return;
      const demoId = 'ST00000001';
      const now = new Date();
      const demoTrail: TrackPoint[] = Array.from({ length: 5 }).map((_, i) => ({
        lat: 15.2993 + i * 0.0008,
        lng: 74.1240 + i * 0.0006,
        t: new Date(now.getTime() - i * 60_000).toISOString(),
      }));
      setLatest({ [demoId]: { lat: demoTrail.lat, lng: demoTrail.lng } });
      setTracks({ [demoId]: demoTrail });
      setFocus(demoId);
    }, 2000);
    return () => clearTimeout(timer);
  }, [latest]);

  const center = useMemo(() => {
    if (focus && latest[focus]) return latest[focus];
    const ids = Object.keys(latest);
    return ids.length ? latest[ids] : fallbackCenter;
  }, [focus, latest]);

  const pushPoint = (touristId: string, lat: number, lng: number, when: Date = new Date()) => {
    setLatest((prev) => ({ ...prev, [touristId]: { lat, lng } }));
    setTracks((prev) => {
      const arr = prev[touristId] ? [...prev[touristId]] : [];
      arr.unshift({ lat, lng, t: when.toISOString() });
      return { ...prev, [touristId]: arr.slice(0, 50) };
    });
    if (!focus) setFocus(touristId);
  };

  const simulateUpdate = () => {
    const ids = Object.keys(latest);
    const id = ids || 'ST00000001';
    const base = latest[id] || center;
    pushPoint(id, base.lat + 0.0005, base.lng + 0.0003);
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Police Monitoring Center</h1>
        <div className="text-sm text-slate-600">
          Center: {center.lat.toFixed(5)}, {center.lng.toFixed(5)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="rounded-lg border border-slate-200 bg-white p-4 h-[360px] flex items-center justify-center">
            <div className="text-center">
              <div className="font-semibold mb-1">Map placeholder</div>
              <div className="text-xs text-slate-500">
                Current center: {center.lat.toFixed(5)}, {center.lng.toFixed(5)}
              </div>
              <button
                onClick={simulateUpdate}
                className="mt-4 px-3 py-1.5 rounded bg-blue-600 text-white text-sm"
              >
                Simulate location update
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="font-semibold mb-2">Tourists ({Object.keys(latest).length})</div>
            <div className="max-h-80 overflow-y-auto space-y-2">
              {Object.keys(latest).map((id) => {
                const lastT = tracks[id]?.?.t; // correct syntax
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
                      Last: {lastT ? new Date(lastT).toLocaleString() : '—'}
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

      <div className="bg-white rounded-lg border border-slate-200 p-3">
        <div className="font-semibold mb-2">Trail (last 10 points)</div>
        <pre className="text-xs whitespace-pre-wrap">
          {focus &&
            tracks[focus]
              ?.slice(0, 10)
              .map(
                (p, i) =>
                  `${i + 1}. ${p.lat.toFixed(5)}, ${p.lng.toFixed(
                    5
                  )} @ ${new Date(p.t).toLocaleTimeString()}`
              )
              .join('\n')}
          {!focus && 'Select a tourist to view recent trail'}
        </pre>
      </div>
    </div>
  );
};

export default PoliceDashboard;
