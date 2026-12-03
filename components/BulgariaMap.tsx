'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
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

function markerIcon(color: string) {
  return L.divIcon({
    className: 'neon-pin-wrap',
    html: `<span class="pin-stage"><span class="neon-pin" style="--pin:${color}"></span></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

function createIcons() {
  return {
    collected: markerIcon('#16a34a'),
    open: markerIcon('#334155'),
    user: markerIcon('#1d4ed8'),
  };
}

/** Зелен neon cluster – броят места в групата */
function createClusterIcon(cluster: L.MarkerCluster) {
  const count = cluster.getChildCount();
  let size = 36;
  let fontSize = 13;
  if (count >= 20) {
    size = 48;
    fontSize = 15;
  } else if (count >= 8) {
    size = 42;
    fontSize = 14;
  }
  return L.divIcon({
    className: 'neon-cluster-wrap',
    html: `<span class="neon-cluster" style="width:${size}px;height:${size}px;font-size:${fontSize}px">${count}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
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
        <MarkerClusterGroup
          chunkedLoading
          maxClusterRadius={50}
          spiderfyOnMaxZoom
          showCoverageOnHover={false}
          iconCreateFunction={createClusterIcon}
          disableClusteringAtZoom={14}
        >
          {safePlaces.map((p) => {
            if (!p || typeof p.lat !== 'number' || typeof p.lng !== 'number') return null;
            return (
              <Marker
                key={p.id}
                position={[p.lat, p.lng]}
                icon={p.visited ? icons.collected : icons.open}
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
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
