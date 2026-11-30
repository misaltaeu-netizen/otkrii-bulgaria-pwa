'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited: boolean;
  category?: string;
  region?: string;
};

function createIcons() {
  return {
    green: new L.Icon({
      iconUrl: '/markers/marker-icon-2x-green.png',
      shadowUrl: '/markers/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    }),
    red: new L.Icon({
      iconUrl: '/markers/marker-icon-2x-red.png',
      shadowUrl: '/markers/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    }),
    blue: new L.Icon({
      iconUrl: '/markers/marker-icon-2x-blue.png',
      shadowUrl: '/markers/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    }),
  };
}

function Recenter({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center && Array.isArray(center) && center.length === 2) {
      map.setView(center, 12);
    }
  }, [center, map]);
  return null;
}

const BULGARIA_BOUNDS: [[number, number], [number, number]] = [
  [41.23, 22.36],
  [44.22, 28.61],
];

// При отваряне показва цяла България, независимо от размера на екрана.
function FitBulgaria({ skip }: { skip: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (!skip) map.fitBounds(BULGARIA_BOUNDS, { padding: [4, 4] });
    // само при първото зареждане
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);
  return null;
}

export default function BulgariaMap({
  places,
  userLocation,
}: {
  places: Place[];
  userLocation?: [number, number] | null;
}) {
  const icons = useMemo(() => createIcons(), []);
  const safePlaces = Array.isArray(places) ? places : [];

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={userLocation && userLocation.length === 2 ? userLocation : [42.7, 25.5]}
        zoom={userLocation ? 10 : 7}
        className="h-full w-full"
        scrollWheelZoom={true}
        touchZoom={true}
        doubleClickZoom={true}
        zoomControl={true}
        zoomSnap={0.25}
        zoomDelta={0.5}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBulgaria skip={!!userLocation} />
        <Recenter center={userLocation || null} />
        {userLocation && userLocation.length === 2 && (
          <Marker position={userLocation} icon={icons.blue}>
            <Popup>
              <strong>Ти си тук</strong>
            </Popup>
          </Marker>
        )}
        {safePlaces.map((p) => {
          if (!p || typeof p.lat !== 'number' || typeof p.lng !== 'number') return null;
          return (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={p.visited ? icons.green : icons.red}
            >
              <Popup>
                <div className="text-center min-w-[120px]">
                  <strong className="text-sm">{p.name}</strong>
                  <br />
                  <Link
                    href={`/places/${p.id}`}
                    className="text-primary underline text-xs font-medium"
                  >
                    Виж детайли →
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
