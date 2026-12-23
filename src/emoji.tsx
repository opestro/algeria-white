import { Image } from 'expo-image';
import type { StyleProp, ImageStyle } from 'react-native';

// Noto Animated Emoji by Google, CC BY 4.0 — https://googlefonts.github.io/noto-emoji-animation/
// ponytail: loaded from Google's CDN; bundle the used files into assets/ before shipping offline-ready builds
const BASE = 'https://fonts.gstatic.com/s/e/notoemoji/latest/';

// codepoints that Google ships animated (checked against data/api.json); the rest fall back to static Noto art
const ANIMATED = new Set(
  '1f44b 1fa99 1f30d 1f9f9 1f381 1f3c6 1f947 1f948 1f949 1f9c3 1f37e 1f4e6 1f4e3 1f389 1f4f8 2705 1f446 1f3c1 1f525 1f49a 1f44f 2728 1f33f 1f33c 1f60e 1f4aa 1f332 1f6d2 26a1 2615 1f512 1f451 1f3e0 1f393 1f331 1f4b8 1f91d 1f6ae 1f30e 1f30f 1f38a 1f973 1f4af 1f64c 1faf6 2b50 1f31f 1f680 23f0 23f3 1f514 1f60d 1f929 1f605 1f911 1f3af 1f48e 1f343 1f984 1f308 1f601 1fae1 1f69a 1f98a 1f43c 1f438 1f981 1f43b 1f422 1f419 1f989 1f920 1f913 1f607 1f60a 1f917 1f61c 1f31e 1f49b 1f49c 1f9e1 1f499 1f388 1f340 1f338 1f30a 1fae7 1f4a7 1f6a9 1f44d 1f440 1f91e 1f970 1f602 1f64f 1fae0 1f914 1f4a1'.split(' '),
);

const codepoint = (e: string) => [...e].map((ch) => ch.codePointAt(0)!.toString(16)).filter((h) => h !== 'fe0f').join('_');

/** Static PNG of an emoji, for places that need a plain URL (web map pins). */
export const emojiUrl = (e: string) => `${BASE}${codepoint(e)}/128.png`;
export const isAnimated = (e: string) => ANIMATED.has(codepoint(e));

/** One emoji as Noto art. `play` animates it when Google ships an animated version. */
export function Emoji({ e, size = 24, play = false, style }: { e: string; size?: number; play?: boolean; style?: StyleProp<ImageStyle> }) {
  const cp = codepoint(e);
  const file = play && ANIMATED.has(cp) ? '512.webp' : size > 42 ? '512.png' : '128.png';
  return (
    <Image
      source={{ uri: `${BASE}${cp}/${file}` }}
      placeholder={file !== '128.png' ? { uri: `${BASE}${cp}/128.png` } : undefined} // small still art until the big one arrives
      placeholderContentFit="contain"
      style={[{ width: size, height: size }, style]}
      contentFit="contain"
      cachePolicy="memory-disk"
      transition={120}
      accessibilityLabel={e}
    />
  );
}
