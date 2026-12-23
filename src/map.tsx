import { useEffect, useRef } from 'react';
import { Text, View, type StyleProp, type ViewStyle } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import type { LatLng } from './data';
import { Emoji } from './emoji';
import { c, f, shadow } from './theme';

export type Pin = { id: string; lat: number; lng: number; emoji: string; label?: string; tone?: { bg: string; fg: string } };
export type MapProps = {
  focus: LatLng; zoom?: number; pins?: Pin[]; selected?: string; me?: LatLng;
  onPick?: (id: string) => void; onMove?: (center: LatLng) => void; style?: StyleProp<ViewStyle>;
};

const region = ({ lat, lng }: LatLng, zoom: number) => {
  const d = 360 / 2 ** zoom;
  return { latitude: lat, longitude: lng, latitudeDelta: d, longitudeDelta: d };
};

/** Native map (Apple Maps on iOS, Google Maps on Android). Web version: map.web.tsx. */
export function Map({ focus, zoom = 15, pins = [], selected, me, onPick, onMove, style }: MapProps) {
  const ref = useRef<MapView>(null);
  useEffect(() => {
    ref.current?.animateToRegion(region(focus, zoom), 450);
  }, [focus, zoom]);

  return (
    <MapView
      ref={ref}
      style={[{ flex: 1 }, style]}
      initialRegion={region(focus, zoom)}
      showsPointsOfInterests={false}
      onRegionChangeComplete={(r) => onMove?.({ lat: r.latitude, lng: r.longitude })}
    >
      {me && (
        <Marker coordinate={{ latitude: me.lat, longitude: me.lng }} anchor={{ x: 0.5, y: 0.5 }} tappable={false}>
          <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(23,134,79,0.18)', alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: c.leaf, borderWidth: 4, borderColor: '#fff' }} />
          </View>
        </Marker>
      )}
      {pins.map((p) => (
        <Marker key={p.id} coordinate={{ latitude: p.lat, longitude: p.lng }} onPress={() => onPick?.(p.id)} anchor={{ x: 0.5, y: 1 }}>
          <PinView pin={p} on={p.id === selected} />
        </Marker>
      ))}
    </MapView>
  );
}

export function PinView({ pin, on }: { pin: Pin; on: boolean }) {
  return (
    <View style={{ alignItems: 'center', transform: [{ scale: on ? 1.15 : 1 }] }}>
      <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: on ? 3 : 0, borderColor: c.forest, ...shadow }}>
        <Emoji e={pin.emoji} size={28} />
      </View>
      {pin.label && (
        <View style={{ marginTop: 3, backgroundColor: pin.tone?.bg ?? (on ? c.lime : c.forest), borderRadius: 999, paddingHorizontal: 7, paddingVertical: 2 }}>
          <Text style={{ color: pin.tone?.fg ?? (on ? c.forest : '#fff'), fontFamily: f.bold, fontSize: 11 }}>{pin.label}</Text>
        </View>
      )}
    </View>
  );
}
