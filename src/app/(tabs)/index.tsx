import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { leaders, me, POINTS_PER_DA, spots } from '../../data';
import { distanceKm } from '../../geo';
import { Mark } from '../../logo';
import { useStore } from '../../store';
import { c, f } from '../../theme';
import { Btn, Card, Divider, Emoji, Face, fmt, Head, Icon, IconBtn, Pill, Row, Screen, T, Tile } from '../../ui';

function nextPickup() {
  const d = new Date();
  d.setDate(d.getDate() + ((4 - d.getDay() + 7) % 7)); // Thursday
  d.setHours(9, 0, 0, 0);
  if (d.getTime() < Date.now()) d.setDate(d.getDate() + 7);
  return d;
}

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  const ms = nextPickup().getTime() - now;
  return [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60];
}

const actions = [
  { emoji: '📦', label: 'Pickup', bg: c.sand, to: '/collect' },
  { emoji: '🧹', label: 'Clean', bg: c.mist, to: '/clean' },
  { emoji: '🤝', label: 'Squad', bg: c.clay, to: '/community' },
  { emoji: '⚡', label: 'Flexy', bg: c.lilac, to: '/rewards' },
] as const;

export default function Home() {
  const { points, kg, cleanups, signal, address } = useStore();
  const [d, h, m] = useCountdown();

  return (
    <Screen>
      <Row>
        <Pressable onPress={() => router.push('/profile')}>
          <Face emoji={me.avatar} size={48} bg={c.clay} play />
        </Pressable>
        <View style={{ flex: 1 }}>
          <T v="small" color={c.stone}>Salam,</T>
          <T v="h2">{me.name}</T>
        </View>
        <IconBtn name="bell" badge />
      </Row>

      <View style={{ backgroundColor: c.forest, borderRadius: 28, padding: 20, overflow: 'hidden', gap: 16 }}>
        <View style={{ position: 'absolute', right: -40, bottom: -50, opacity: 0.08 }}>
          <Mark size={220} dark />
        </View>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ gap: 8 }}>
            <Pill icon="map-pin" bg="rgba(212,242,106,0.14)" color={c.lime}>{me.hood}</Pill>
            <T v="h2" color="#fff">Next pickup in</T>
          </View>
          <Emoji e="🚚" size={56} play />
        </Row>
        <Row gap={18} style={{ alignItems: 'flex-end' }}>
          {[[d, 'days'], [h, 'hours'], [m, 'min']].map(([n, u]) => (
            <View key={u}>
              <T v="display" color="#fff" style={{ fontSize: 44, lineHeight: 48 }}>{String(n).padStart(2, '0')}</T>
              <T v="label" color={c.lime}>{u}</T>
            </View>
          ))}
        </Row>
        <Row gap={6}>
          <Icon name="clock" size={14} color="rgba(255,255,255,0.6)" />
          <T v="small" color="rgba(255,255,255,0.7)">Thursday · 9:00 – 12:00 · Truck 3</T>
        </Row>
        <Btn kind={signal ? 'light' : 'accent'} icon={signal ? 'check' : 'arrow-right'} title={signal ? 'Bags are ready' : 'Get my bags ready'} onPress={() => router.push('/collect')} />
      </View>

      <Row>
        <Card style={{ flex: 1, gap: 12 }} onPress={() => router.push('/rewards')}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T v="label" color={c.stone}>Points</T>
            <Tile emoji="🪙" bg={c.sand} size={34} />
          </Row>
          <View>
            <T v="h1">{fmt(points)}</T>
            <T v="small" color={c.stone}>≈ {fmt(Math.floor(points / POINTS_PER_DA))} DA Flexy</T>
          </View>
        </Card>
        <Card style={{ flex: 1, gap: 12 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T v="label" color={c.stone}>Recycled</T>
            <Tile emoji="🌍" bg={c.sage} size={34} />
          </Row>
          <View>
            <T v="h1">{kg}<T v="h3" color={c.stone}> kg</T></T>
            <T v="small" color={c.stone}>{cleanups} spots cleaned</T>
          </View>
        </Card>
      </Row>

      <Row gap={0} style={{ justifyContent: 'space-between' }}>
        {actions.map((a) => (
          <Pressable key={a.to} onPress={() => router.push(a.to)} style={({ pressed }) => ({ alignItems: 'center', gap: 8, width: '24%', opacity: pressed ? 0.7 : 1 })}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: a.bg, alignItems: 'center', justifyContent: 'center' }}>
              <Emoji e={a.emoji} size={32} />
            </View>
            <T v="label" style={{ fontFamily: f.bold }}>{a.label}</T>
          </Pressable>
        ))}
      </Row>

      <Head title="Spots near you" action="Map" onAction={() => router.push('/clean')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingVertical: 4 }}>
        {spots.map((s) => (
          <Card key={s.id} style={{ width: 176, padding: 10, gap: 10 }} onPress={() => router.push('/clean')}>
            <View style={{ height: 110, borderRadius: 16, overflow: 'hidden' }}>
              <Image source={s.photo} style={{ width: '100%', height: '100%' }} contentFit="cover" />
              <View style={{ position: 'absolute', left: 8, top: 8, width: 34, height: 34, borderRadius: 17, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                <Emoji e={s.emoji} size={20} />
              </View>
            </View>
            <View style={{ paddingHorizontal: 4, gap: 2 }}>
              <T v="h3" lines={1}>{s.title}</T>
              <T v="small" color={c.stone} lines={1}>{s.place}</T>
            </View>
            <Row style={{ justifyContent: 'space-between', paddingHorizontal: 4, paddingBottom: 4 }}>
              <Pill>+{s.bounty} pts</Pill>
              <T v="label" color={c.stone}>{distanceKm(address.at, s).toFixed(1)} km</T>
            </Row>
          </Card>
        ))}
      </ScrollView>

      <Head title={`Top in ${me.hood}`} action="All" onAction={() => router.push('/rewards')} />
      <Card style={{ paddingVertical: 6 }}>
        {leaders.slice(0, 4).map((l, i) => (
          <View key={l.name}>
            {i > 0 && <Divider />}
            <Row style={{ paddingVertical: 12 }}>
              <T v="h3" color={i < 3 ? c.ink : c.stone} style={{ width: 18 }}>{i + 1}</T>
              <Face emoji={l.avatar} size={40} bg={[c.sand, c.mist, c.clay, c.sage][i]} />
              <T v="h3" style={{ flex: 1 }}>{l.name}{l.me ? ' · you' : ''}</T>
              {i === 0 && <Emoji e="👑" size={20} />}
              <T v="h3" color={l.me ? c.leaf : c.ink}>{fmt(l.me ? points : l.pts)}</T>
            </Row>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
