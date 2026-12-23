import { Image, type ImageSource as Source } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useRef, useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { events, type Event, type Spot } from './data';
import { c, f, lift } from './theme';
import { Bar, Card, Emoji, fmt, Head, Icon, Pill, Row, T, Tile, type IconName } from './ui';

// Pieces shared by both versions of the app (src/app and src/move).

type ImageSource = number | Source;
export const km = (n: number) => (n < 0.05 ? 'right here' : n < 1 ? `${Math.round(n * 100) * 10} m` : `${n.toFixed(1)} km`);
const mins = (m: number) => (m < 60 ? `~${m} min` : `~${m / 60} h`);

const verdict = (crew: number): { text: string; bg: string; fg: string; icon: IconName } =>
  crew <= 1 ? { text: 'You can do this one alone', bg: c.sage, fg: c.sageDeep, icon: 'user' }
  : crew <= 3 ? { text: `Bring ${crew - 1} friend${crew > 2 ? 's' : ''}`, bg: c.sand, fg: c.sandDeep, icon: 'users' }
  : { text: `Big job: about ${crew} people`, bg: c.clay, fg: c.clayDeep, icon: 'flag' };

/** What is there, how big it is, and whether you can do it alone. */
export function SpotFacts({ s }: { s: Pick<Spot, 'items' | 'area' | 'crew' | 'mins'> }) {
  const v = verdict(s.crew);
  return (
    <>
      <View style={{ gap: 8 }}>
        <T v="label" color={c.stone}>What&apos;s there</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {s.items.map(([e, label]) => (
            <Row key={label} gap={6} style={{ backgroundColor: c.paper, borderRadius: 999, paddingLeft: 6, paddingRight: 11, paddingVertical: 5 }}>
              <Emoji e={e} size={18} />
              <T v="label" style={{ fontFamily: f.bold }}>{label}</T>
            </Row>
          ))}
        </View>
      </View>
      <Row gap={8}>
        {([['maximize', `${s.area} m²`, 'Area'], ['users', `${s.crew}`, s.crew > 1 ? 'People' : 'Person'], ['clock', mins(s.mins), 'Time']] as const).map(([icon, n, l]) => (
          <View key={l} style={{ flex: 1, backgroundColor: c.paper, borderRadius: 16, padding: 12, gap: 6 }}>
            <Icon name={icon} size={16} color={c.stone} />
            <T v="h3">{n}</T>
            <T v="label" color={c.stone}>{l}</T>
          </View>
        ))}
      </Row>
      <Row gap={8} style={{ backgroundColor: v.bg, borderRadius: 14, padding: 12 }}>
        <Icon name={v.icon} size={16} color={v.fg} />
        <T v="small" color={v.fg} style={{ fontFamily: f.bold, flex: 1 }}>{v.text}</T>
      </Row>
    </>
  );
}

/** Drag sideways across the photo to wipe the mess away. */
export function Compare({ before, after }: { before: ImageSource; after: ImageSource }) {
  const [w, setW] = useState(0);
  const [at, setAt] = useState(0.5);
  const from = useRef({ x: 0, y: 0, at: 0.5 });
  const clamp = (n: number) => Math.min(0.97, Math.max(0.03, n));
  const tag = (label: string, side: 'left' | 'right') => (
    <View style={{ position: 'absolute', [side]: 10, top: 10, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 999, paddingHorizontal: 9, paddingVertical: 4 }}><T v="label" style={{ fontFamily: f.bold, fontSize: 11 }}>{label}</T></View>
  );
  return (
    <View
      accessible accessibilityRole="adjustable" accessibilityLabel="Before and after photo, drag to compare"
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => setAt((n) => clamp(n + (e.nativeEvent.actionName === 'increment' ? 0.2 : -0.2)))}
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      // up and down still scrolls the page, only a sideways drag moves the line
      onStartShouldSetResponderCapture={(e) => { from.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY, at }; return false; }}
      onStartShouldSetResponder={() => false}
      onMoveShouldSetResponder={(e) => { const dx = Math.abs(e.nativeEvent.pageX - from.current.x); return dx > 5 && dx > Math.abs(e.nativeEvent.pageY - from.current.y); }}
      onResponderTerminationRequest={() => false}
      onResponderMove={(e) => { if (w) setAt(clamp(from.current.at + (e.nativeEvent.pageX - from.current.x) / w)); }}
      style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: 18, overflow: 'hidden', backgroundColor: c.sage }}
    >
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
        <Image source={after} style={{ width: '100%', height: '100%' }} contentFit="cover" />
        {tag('After', 'right')}
        <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${at * 100}%`, overflow: 'hidden' }}>
          <Image source={before} style={{ width: w, height: '100%' }} contentFit="cover" />
          {tag('Before', 'left')}
        </View>
        <View style={{ position: 'absolute', left: `${at * 100}%`, top: 0, bottom: 0, width: 3, marginLeft: -1.5, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
          <Row gap={0} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', justifyContent: 'center' }}><Icon name="chevron-left" size={16} /><Icon name="chevron-right" size={16} /></Row>
        </View>
      </View>
    </View>
  );
}

/** A dashed box that asks for a photo, then shows it. */
export function Slot({ label, taken, onPress, bg = c.clay, height = 140, children }: { label: string; taken: boolean; onPress?: () => void; bg?: string; height?: number; children?: ReactNode }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={taken ? `${label} photo` : `Take ${label.toLowerCase()} photo`} disabled={!onPress} onPress={onPress} style={{ flex: 1, height, borderRadius: 18, overflow: 'hidden', backgroundColor: taken ? bg : c.paper, borderWidth: taken ? 0 : 1.5, borderStyle: 'dashed', borderColor: c.pebble, alignItems: 'center', justifyContent: 'center', gap: 8 }}>
      {taken ? children : <Icon name="camera" size={24} color={c.stone} />}
      <View style={taken ? { position: 'absolute', left: 8, top: 8, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 } : undefined}>
        <T v="label" color={taken ? c.ink : c.stone} style={{ fontFamily: f.bold }}>{taken ? label : `Take ${label.toLowerCase()} photo`}</T>
      </View>
    </Pressable>
  );
}

export function EventList() {
  const past = events.filter((e) => e.done);
  return (
    <>
      {events.filter((e) => !e.done).map((e) => <EventCard key={e.id} e={e} />)}
      {past.length > 0 && <Head title="Finished" />}
      {past.map((e) => (
        <Card key={e.id} style={{ gap: 14 }}>
          {/* only the title opens the event, the photo is for dragging */}
          <Pressable accessibilityRole="link" accessibilityLabel={e.title} onPress={() => router.push(`/event/${e.id}`)}><Row>
            <Tile emoji={e.emoji} />
            <View style={{ flex: 1 }}><T v="h3" lines={1}>{e.title}</T><T v="small" color={c.stone} lines={1}>{e.date.split(' · ')[0]}, {e.joined} people</T></View>
            <Icon name="chevron-right" size={20} color={c.stone} />
          </Row></Pressable>
          {e.done && <Compare before={e.done.before} after={e.done.after} />}
          {e.done && <Row gap={6}><Pill icon="trash-2">{e.done.bags} bags</Pill><Pill icon="award">{e.done.winner}</Pill></Row>}
        </Card>
      ))}
    </>
  );
}

function EventCard({ e }: { e: Event }) {
  return (
    <Card style={{ padding: 0, overflow: 'hidden' }} onPress={() => router.push(`/event/${e.id}`)}>
      <LinearGradient colors={e.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ height: 132, padding: 16, justifyContent: 'space-between' }}>
        <Emoji e={e.emoji} size={88} play style={{ position: 'absolute', right: 14, top: 22 }} />
        <Pill icon="award" bg="rgba(255,255,255,0.18)" color="#fff">{e.prize}</Pill>
        <T v="h2" color="#fff" style={{ maxWidth: '68%' }}>{e.title}</T>
      </LinearGradient>
      <View style={{ padding: 16, gap: 12 }}>
        <Row gap={6}>
          <Icon name="calendar" size={14} color={c.stone} />
          <T v="small" color={c.stone} style={{ flex: 1 }}>{e.date} · {e.org}</T>
        </Row>
        <Bar value={e.raised / e.goal} />
        <Row style={{ justifyContent: 'space-between' }}>
          <T v="label" style={{ fontFamily: f.bold }}>{fmt(e.raised)} <T v="label" color={c.stone}>of {fmt(e.goal)} DA</T></T>
          <Row gap={4}><Icon name="users" size={13} color={c.stone} /><T v="label" color={c.stone}>{e.joined} going</T></Row>
        </Row>
      </View>
    </Card>
  );
}

/* Floating tab bar */
export const NAV_HEIGHT = 66;
export const useNavBottom = () => Math.max(useSafeAreaInsets().bottom - 6, 14);

export function NavBar({ children }: { children: ReactNode }) {
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: useNavBottom(), alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 999, padding: 6, width: '92%', maxWidth: 440, ...lift }}>{children}</View>
    </View>
  );
}
export function NavTab({ icon, label, active, onPress }: { icon: IconName; label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected: active }} accessibilityLabel={label} style={{ flex: 1, height: 54, alignItems: 'center', justifyContent: 'center', gap: 3 }}>
      <Icon name={icon} size={21} color={active ? c.forest : c.stone} />
      <Text style={{ fontFamily: active ? f.bold : f.semi, fontSize: 11, color: active ? c.forest : c.stone }}>{label}</Text>
      {active && <View style={{ position: 'absolute', bottom: 2, width: 4, height: 4, borderRadius: 2, backgroundColor: c.leaf }} />}
    </Pressable>
  );
}
export function NavPlus({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={{ flex: 1, alignItems: 'center' }}>
      <View style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: c.forest, alignItems: 'center', justifyContent: 'center', borderWidth: active ? 3 : 0, borderColor: c.lime }}>
        <Icon name="plus" size={26} color={c.lime} />
      </View>
    </Pressable>
  );
}
