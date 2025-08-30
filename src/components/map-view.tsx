"use client";

import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import { LatLngExpression, LatLngBounds } from 'leaflet';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from 'react';

// Leaflet's default icons are not easily available in Next.js, so we create custom ones.
import L from 'leaflet';

const createIcon = (color: string) => new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const startIcon = createIcon('green');
const endIcon = createIcon('red');


interface MapViewProps {
  startCoords: [number, number];
  destinationCoords: [number, number];
}

function ChangeView({ bounds }: { bounds: LatLngBounds }) {
    const map = useMap();
    useEffect(() => {
        if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [map, bounds]);
    return null;
}

export function MapView({ startCoords, destinationCoords }: MapViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const startPosition: LatLngExpression = startCoords;
  const destinationPosition: LatLngExpression = destinationCoords;

  // Create bounds to fit the map to
  const bounds = new LatLngBounds([startPosition, destinationPosition]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Route Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-96 rounded-lg overflow-hidden border">
           {isClient && (
             <MapContainer
              key={`${startCoords.join(',')}-${destinationCoords.join(',')}`}
              center={startPosition}
              zoom={13}
              scrollWheelZoom={false}
              style={{ height: '100%', width: '100%' }}
             >
              <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={startPosition} icon={startIcon} />
              <Marker position={destinationPosition} icon={endIcon} />
              <Polyline positions={[startPosition, destinationPosition]} color="blue" />
              <ChangeView bounds={bounds} />
             </MapContainer>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
