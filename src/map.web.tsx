import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import type { LatLng } from './data';
import { emojiUrl } from './emoji';
import type { MapProps, Pin } from './map';
import { c } from './theme';

export type { MapProps, Pin };

const pinIcon = (p: Pin, on: boolean) =>
  L.divIcon({
    className: '',
    iconSize: [60, 72],
    iconAnchor: [30, 72],
    html: `<div style="display:flex;flex-direction:column;align-items:center;transform:scale(${on ? 1.15 : 1});transform-origin:bottom center;font-family:PlusJakartaSans_700Bold,sans-serif">
      <div style="width:46px;height:46px;border-radius:23px;background:#fff;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border:${on ? 3 : 0}px solid ${c.forest};box-shadow:0 8px 24px rgba(14,59,46,.18)">
        <img src="${emojiUrl(p.emoji)}" width="28" height="28" alt="" />
      </div>
      ${p.label ? `<div style="margin-top:3px;background:${p.tone?.bg ?? (on ? c.lime : c.forest)};color:${p.tone?.fg ?? (on ? c.forest : '#fff')};border-radius:999px;padding:2px 7px;font-size:11px;white-space:nowrap">${p.label}</div>` : ''}
    </div>`,
  });

const meIcon = L.divIcon({ className: '', iconSize: [18, 18], html: `<div style="width:18px;height:18px;border-radius:9px;background:${c.leaf};border:4px solid #fff;box-sizing:border-box;box-shadow:0 0 0 10px rgba(23,134,79,.18)"></div>` });

function Sync({ focus, zoom, onMove }: { focus: LatLng; zoom: number; onMove?: (c: LatLng) => void }) {
  const map = useMap();
  useEffect(() => {
    // flyTo zooms on the way and cancels tiles that are still loading, so only use it when the zoom changes
    if (map.getZoom() === zoom) map.panTo([focus.lat, focus.lng], { duration: 0.45 });
    else map.flyTo([focus.lat, focus.lng], zoom, { duration: 0.45 });
  }, [map, focus, zoom]);
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize({ pan: false })); // Leaflet only measures its box once
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map]);
  useMapEvents({ moveend: () => onMove?.({ lat: map.getCenter().lat, lng: map.getCenter().lng }) });
  return null;
}

/** Web map: Leaflet with OpenStreetMap tiles, softened to the brand palette. Native version: map.tsx. */
export function Map({ focus, zoom = 15, pins = [], selected, me, onPick, onMove, style }: MapProps) {
  const start = useMemo(() => [focus.lat, focus.lng] as [number, number], []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <View style={[{ flex: 1, overflow: 'hidden' }, style]}>
      <MapContainer center={start} zoom={zoom} zoomControl={false} attributionControl style={{ width: '100%', height: '100%' }}>
        {/* ponytail: OSM's own tile server is fair-use only; switch to a keyed provider (MapTiler, Stadia) before launch */}
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="nadhif-tiles"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <style>{'.leaflet-container{background:#E9EFEA}.nadhif-tiles{filter:saturate(.55) brightness(1.04) sepia(.08)}'}</style>
        <Sync focus={focus} zoom={zoom} onMove={onMove} />
        {me && <Marker position={[me.lat, me.lng]} icon={meIcon} interactive={false} />}
        {pins.map((p) => (
          <Marker key={p.id + (p.id === selected)} position={[p.lat, p.lng]} icon={pinIcon(p, p.id === selected)} eventHandlers={{ click: () => onPick?.(p.id) }} />
        ))}
      </MapContainer>
    </View>
  );
}
