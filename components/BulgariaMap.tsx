'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';
import { distanceKm } from '@/lib/geo';

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited: boolean;
};

const NEAR_KM = 80;

function markerIcon(color: string, kind: 'idle' | 'live' | 'near' | 'you', delay = 0) {
  const ripple =
    kind === 'live' || kind === 'near'
      ? `<span class="neon-ripple${kind === 'near' ? ' neon-ripple-near' : ''}" style="animation-delay:${delay}s"></span>`
      : '';
  return L.divIcon({
    className: 'neon-pin-wrap',
    html: `<span class="pin-stage pin-${kind}">${ripple}<span class="neon-pin" style="--pin:${color}"></span></span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -16],
  });
}

function createIcons() {
  const delays = [0, 0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45];
  return {
    collected: markerIcon('#39ff14', 'idle'),
    user: markerIcon('#ffffff', 'you'),
    open: delays.map((delay) => markerIcon('#3d7dff', 'live', delay)),
    near: delays.map((delay) => markerIcon('#00e5ff', 'near', delay)),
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
          <Marker position={userLocation} icon={icons.user}>
            <Popup>
              <strong>Ти си тук</strong>
            </Popup>
          </Marker>
        )}
        {safePlaces.map((p, index) => {
          if (!p || typeof p.lat !== 'number' || typeof p.lng !== 'number') return null;
          const near =
            !p.visited &&
            userLocation &&
            userLocation.length === 2 &&
            distanceKm(userLocation[0], userLocation[1], p.lat, p.lng) <= NEAR_KM;
          const bucket = index % icons.open.length;
          const icon = p.visited ? icons.collected : near ? icons.near[bucket] : icons.open[bucket];
          return (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={icon}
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
