import * as Location from 'expo-location';
import { Platform } from 'react-native';
import type { LatLng } from './data';

export const distanceKm = (a: LatLng, b: LatLng) => {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

/** Ask for permission and return the device position, or null if refused/unavailable. */
export async function myPosition(): Promise<LatLng | null> {
  try {
    const { granted } = await Location.requestForegroundPermissionsAsync();
    if (!granted) return null;
    const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return { lat: coords.latitude, lng: coords.longitude };
  } catch {
    return null;
  }
}

/** Street-level address for a point. Native uses the OS geocoder; web has none in expo-location. */
export async function addressOf({ lat, lng }: LatLng): Promise<string> {
  try {
    if (Platform.OS === 'web') {
      // ponytail: OSM Nominatim (1 req/s, fair use). Move to our backend or a paid geocoder before launch.
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=fr&lat=${lat}&lon=${lng}`);
      const a = (await res.json()).address ?? {};
      return [a.road ?? a.pedestrian, a.neighbourhood ?? a.suburb, a.town ?? a.city ?? a.village].filter((x, i, all) => x && all.indexOf(x) === i).join(', ');
    }
    const [a] = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
    return a ? [a.street ?? a.name, a.district, a.city].filter((x, i, all) => x && all.indexOf(x) === i).join(', ') : '';
  } catch {
    return '';
  }
}
