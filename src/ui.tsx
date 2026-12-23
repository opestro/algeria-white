import Feather from '@expo/vector-icons/Feather';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, ScrollView, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Emoji } from './emoji';
import { c, f, shadow } from './theme';

export { Emoji };
export type IconName = ComponentProps<typeof Feather>['name'];
export const Icon = ({ name, size = 20, color = c.ink }: { name: IconName; size?: number; color?: string }) => <Feather name={name} size={size} color={color} />;

const type = {
  display: { fontSize: 34, fontFamily: f.display, letterSpacing: -1.2, lineHeight: 38 },
  h1: { fontSize: 26, fontFamily: f.display, letterSpacing: -0.8, lineHeight: 31 },
  h2: { fontSize: 19, fontFamily: f.bold, letterSpacing: -0.4, lineHeight: 24 },
  h3: { fontSize: 16, fontFamily: f.bold, letterSpacing: -0.2, lineHeight: 21 },
  body: { fontSize: 15, fontFamily: f.body, lineHeight: 21 },
  small: { fontSize: 13, fontFamily: f.body, lineHeight: 18 },
  label: { fontSize: 12, fontFamily: f.semi, lineHeight: 16, letterSpacing: 0.2 },
} satisfies Record<string, TextStyle>;

export function T({ v = 'body', color = c.ink, style, children, lines }: {
  v?: keyof typeof type; color?: string; style?: StyleProp<TextStyle>; children: ReactNode; lines?: number;
}) {
  return <Text numberOfLines={lines} style={[type[v], { color }, style]}>{children}</Text>;
}

export function Screen({ children, bottomPad = 130, footer }: { children: ReactNode; bottomPad?: number; footer?: ReactNode }) {
  const { top, bottom } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: c.paper }}>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerStyle={{ paddingTop: top + 10, paddingBottom: footer ? 24 : bottomPad, alignItems: 'center' }} showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: 520, paddingHorizontal: 20, gap: 20 }}>{children}</View>
      </ScrollView>
      {footer && (
        <View style={{ alignItems: 'center', borderTopWidth: 1, borderColor: c.line }}>
          <View style={{ width: '100%', maxWidth: 520, paddingHorizontal: 20, paddingTop: 12, paddingBottom: Math.max(bottom, 14) }}>{footer}</View>
        </View>
      )}
    </View>
  );
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  const base: StyleProp<ViewStyle> = [{ backgroundColor: c.card, borderRadius: 24, padding: 18, ...shadow }, style];
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [base, pressed && { opacity: 0.92, transform: [{ scale: 0.985 }] }]}>
      {children}
    </Pressable>
  );
}

const btn = {
  primary: { bg: c.forest, fg: '#fff', border: c.forest },
  accent: { bg: c.lime, fg: c.forest, border: c.lime },
  leaf: { bg: c.leaf, fg: '#fff', border: c.leaf },
  light: { bg: '#fff', fg: c.forest, border: '#fff' },
  outline: { bg: 'transparent', fg: c.forest, border: c.line },
};

export function Btn({ title, icon, onPress, kind = 'primary', style, disabled, small }: {
  title: string; icon?: IconName; onPress?: () => void; kind?: keyof typeof btn; style?: StyleProp<ViewStyle>; disabled?: boolean; small?: boolean;
}) {
  const k = btn[kind];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        { height: small ? 40 : 54, borderRadius: 999, alignItems: 'center', justifyContent: 'center', paddingHorizontal: small ? 16 : 22, flexDirection: 'row', gap: 8, backgroundColor: k.bg, borderWidth: 1.5, borderColor: k.border },
        disabled && { opacity: 0.35 },
        pressed && { transform: [{ scale: 0.97 }] },
        style,
      ]}
    >
      {icon && <Icon name={icon} size={small ? 16 : 18} color={k.fg} />}
      <T v={small ? 'label' : 'h3'} color={k.fg} style={small && { fontFamily: f.bold, fontSize: 13 }}>{title}</T>
    </Pressable>
  );
}

/** Round white icon button, as in the header bell/back. */
export function IconBtn({ name, label = name, onPress, dark, badge }: { name: IconName; label?: string; onPress?: () => void; dark?: boolean; badge?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={6} style={({ pressed }) => ({ width: 46, height: 46, borderRadius: 23, backgroundColor: dark ? 'rgba(255,255,255,0.14)' : '#fff', alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1, ...(dark ? {} : shadow) })}>
      <Icon name={name} size={20} color={dark ? '#fff' : c.ink} />
      {badge && <View style={{ position: 'absolute', top: 11, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: c.red, borderWidth: 1.5, borderColor: '#fff' }} />}
    </Pressable>
  );
}

export function Pill({ children, icon, bg = c.sage, color = c.sageDeep, style }: { children: ReactNode; icon?: IconName; bg?: string; color?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ backgroundColor: bg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5 }, style]}>
      {icon && <Icon name={icon} size={13} color={color} />}
      <T v="label" color={color} style={{ fontFamily: f.bold }}>{children}</T>
    </View>
  );
}

/** Round emoji avatar / badge. */
export function Face({ emoji, size = 44, bg = c.sand, ring, play }: { emoji: string; size?: number; bg?: string; ring?: string; play?: boolean }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', borderWidth: ring ? 2.5 : 0, borderColor: ring }}>
      <Emoji e={emoji} size={size * 0.62} play={play} />
    </View>
  );
}

export function Faces({ list, size = 32 }: { list: string[]; size?: number }) {
  const bgs = [c.sand, c.clay, c.mist, c.sage, c.lilac];
  return (
    <View style={{ flexDirection: 'row' }}>
      {list.map((e, i) => (
        <View key={i} style={{ marginLeft: i ? -size / 3 : 0 }}>
          <Face emoji={e} size={size} bg={bgs[i % bgs.length]} ring="#fff" />
        </View>
      ))}
    </View>
  );
}

export function Head({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: -6 }}>
      <T v="h2">{title}</T>
      {action && (
        <Pressable onPress={onAction} hitSlop={10} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <T v="label" color={c.stone}>{action}</T>
          <Icon name="chevron-right" size={14} color={c.stone} />
        </Pressable>
      )}
    </View>
  );
}

export function Bar({ value, color = c.leaf, bg = c.sage, height = 8 }: { value: number; color?: string; bg?: string; height?: number }) {
  return (
    <View style={{ height, borderRadius: height, backgroundColor: bg, overflow: 'hidden' }}>
      <View style={{ width: `${Math.min(100, value * 100)}%`, height: '100%', borderRadius: height, backgroundColor: color }} />
    </View>
  );
}

export function Row({ children, gap = 12, style }: { children: ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>{children}</View>;
}

export const Divider = () => <View style={{ height: 1, backgroundColor: c.line }} />;

/** Tinted square holding an emoji or icon — the app's category tile. */
export function Tile({ emoji, icon, bg = c.sage, color = c.sageDeep, size = 48, play }: { emoji?: string; icon?: IconName; bg?: string; color?: string; size?: number; play?: boolean }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.32, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      {emoji ? <Emoji e={emoji} size={size * 0.6} play={play} /> : icon && <Icon name={icon} size={size * 0.44} color={color} />}
    </View>
  );
}

export function Emojis({ list, size = 30, play }: { list: string[]; size?: number; play?: boolean }) {
  return <Row gap={4}>{list.map((e, i) => <Emoji key={i} e={e} size={size} play={play} />)}</Row>;
}

/** Segmented control. */
export function Segments<K extends string>({ items, value, onChange }: { items: readonly K[]; value: K; onChange: (k: K) => void }) {
  return (
    <Row gap={4} style={{ backgroundColor: '#ECE9E0', borderRadius: 999, padding: 4 }}>
      {items.map((s) => (
        <Pressable key={s} onPress={() => onChange(s)} style={{ flex: 1, paddingVertical: 10, borderRadius: 999, alignItems: 'center', backgroundColor: value === s ? '#fff' : 'transparent', ...(value === s ? shadow : {}) }}>
          <T v="label" color={value === s ? c.ink : c.stone} style={{ fontFamily: f.bold, fontSize: 13 }}>{s}</T>
        </Pressable>
      ))}
    </Row>
  );
}

export const fmt = (n: number) => n.toLocaleString('en-US');
