"use client";

import * as React from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix Leaflet default marker icon issue with bundlers.
// Default icon paths from leaflet are broken in webpack/Next.js.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export interface BranchLocation {
  id: string;
  name: string;
  status: string;
  tone: "live" | "danger" | "warn" | "brand";
  wait: string;
  occupancy: number;
  lat: number;
  lng: number;
  color: string;
}

const toneColors: Record<string, string> = {
  live: "#059669",
  danger: "#dc2626",
  warn: "#d97706",
  brand: "#1c3a68",
};

/** Create a coloured circle-marker div icon. */
function createBranchIcon(tone: string, pulsing = false) {
  const color = toneColors[tone] || "#1c3a68";
  const html = `
    <div style="position:relative;width:32px;height:32px;display:flex;align-items:center;justify-content:center">
      ${pulsing ? '<div style="position:absolute;inset:-4px;border-radius:50%;background:' + color + '33;animation:pulse-ring 2s infinite"></div>' : ""}
      <div style="width:18px;height:18px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);z-index:1"></div>
    </div>
  `;
  return L.divIcon({
    html,
    className: "branch-marker",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -20],
  });
}

export default function LeafletBranchMap({ branches }: { branches: BranchLocation[] }) {
  // Compute map center from branch positions
  const center: [number, number] = React.useMemo(() => {
    if (branches.length === 0) return [40.7128, -74.006];
    const lat = branches.reduce((s, b) => s + b.lat, 0) / branches.length;
    const lng = branches.reduce((s, b) => s + b.lng, 0) / branches.length;
    return [lat, lng];
  }, [branches]);

  return (
    <MapContainer
      center={center}
      zoom={13}
      className="h-full w-full"
      scrollWheelZoom
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {branches.map((b) => (
        <Marker
          key={b.id}
          position={[b.lat, b.lng]}
          icon={createBranchIcon(b.tone, b.tone === "danger")}
        >
          <Tooltip permanent={false} direction="top" offset={[0, -16]}>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{b.name}</div>
          </Tooltip>
          <Popup>
            <div style={{ minWidth: 180, fontFamily: "Inter, sans-serif" }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{b.name}</div>
              <div style={{ fontSize: 12, color: "#5d6b82", marginBottom: 8 }}>{b.id}</div>
              <div style={{ display: "flex", gap: 12, fontSize: 13 }}>
                <div>
                  <span style={{ color: "#5d6b82", fontSize: 11 }}>Wait</span>
                  <br />
                  <span style={{ fontWeight: 700 }}>{b.wait}</span>
                </div>
                <div>
                  <span style={{ color: "#5d6b82", fontSize: 11 }}>Occupancy</span>
                  <br />
                  <span style={{ fontWeight: 700 }}>{b.occupancy}%</span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
