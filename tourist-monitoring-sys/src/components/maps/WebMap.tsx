import React, { useEffect, useMemo, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

type LatLng = { lat: number; lng: number };

export interface WebMapProps {
  center: LatLng;
  zoom?: number;
  apiKey?: string; // optional override for testing
  height?: number;
  markerColor?: string;
}

export default function WebMap({ center, zoom = 13, apiKey, height = 360, markerColor = 'blue' }: WebMapProps) {
  const key = apiKey ?? import.meta.env.VITE_MAPS_API_KEY;
  const memoCenter = useMemo(() => ({ ...center }), [center.lat, center.lng]);

  // Map is controlled by props; @vis.gl/react-google-maps re-renders marker at new position
  return (
    <APIProvider apiKey={key}>
      <div style={{ height, width: '100%', borderRadius: 12, overflow: 'hidden' }}>
        <Map defaultZoom={zoom} defaultCenter={memoCenter} gestureHandling="greedy" disableDefaultUI>
          <AdvancedMarker position={memoCenter}>
            <Pin background={markerColor} glyphColor="white" borderColor="white" />
          </AdvancedMarker>
        </Map>
      </div>
    </APIProvider>
  );
}
