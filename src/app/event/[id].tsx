import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { events } from '../../data';
import { Compare } from '../../parts';
import { useStore } from '../../store';
import { c, f } from '../../theme';
import { Bar, Btn, Card, Divider, Emoji, fmt, IconBtn, Pill, Row, Screen, T, Tile, type IconName } from '../../ui';

export default function EventDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const e = events.find((x) => x.id === id) ?? events[0];
  const { top } = useSafeAreaInsets();
  const { show } = useStore();
  const [going, setGoing] = useState(false);
  const [raised, setRaised] = useState(e.raised);
  const [gift, setGift] = useState(1000);

  const info: [IconName, string, string][] = [
    ['calendar', 'When', e.date],
    ['map-pin', 'Where', e.place],
    ['users', e.done ? 'Came' : 'Going', `${e.joined + (going ? 1 : 0)} people`],
  ];

  return (
    <Screen bottomPad={40}>
      <LinearGradient colors={e.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 28, padding: 18, height: 250, justifyContent: 'space-between', overflow: 'hidden', marginTop: -top + 8 }}>
        <Emoji e={e.emoji} size={150} play style={{ position: 'absolute', right: -4, bottom: -10 }} />
        <IconBtn name="x" dark onPress={() => router.back()} />
        <View style={{ maxWidth: '60%', gap: 4 }}>
          <T v="h1" color="#fff">{e.title}</T>
          <T v="small" color="rgba(255,255,255,0.8)">by {e.org}</T>
        </View>
      </LinearGradient>

      {e.done && (
        <Card style={{ gap: 14 }}>
          <Row style={{ justifyContent: 'space-between' }}><T v="h2">Before and after</T><Pill icon="trash-2">{e.done.bags} bags</Pill></Row>
          <Compare before={e.done.before} after={e.done.after} />
          <Row gap={10}><Emoji e="🏆" size={26} /><T style={{ flex: 1 }}>{e.done.winner} won</T></Row>
        </Card>
      )}

      <Card style={{ paddingVertical: 4 }}>
        {info.map(([icon, label, text], i) => (
          <View key={label}>
            {i > 0 && <Divider />}
            <Row style={{ paddingVertical: 12 }}>
              <Tile icon={icon} size={38} />
              <T v="small" color={c.stone} style={{ width: 52 }}>{label}</T>
              <T v="h3" style={{ flex: 1 }}>{text}</T>
            </Row>
          </View>
        ))}
      </Card>

      <Card style={{ gap: 14 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <T v="h2">Rewards</T>
          <T v="h3" color={c.leaf}>{e.prize}</T>
        </Row>
        {e.prizes.map(([icon, text]) => (
          <Row key={text} gap={10}><Emoji e={icon} size={26} /><T style={{ flex: 1 }}>{text}</T></Row>
        ))}
      </Card>

      {!e.done && <Card style={{ gap: 14 }}>
        <T v="h2">Support this cleanup</T>
        <View style={{ gap: 8 }}>
          <Bar value={raised / e.goal} />
          <T v="small" color={c.stone}><T v="small" style={{ fontFamily: f.bold }}>{fmt(raised)} DA</T> raised of {fmt(e.goal)} DA</T>
        </View>
        <Row gap={8}>
          {[500, 1000, 2000, 5000].map((a) => (
            <Pressable key={a} onPress={() => setGift(a)} style={{ flex: 1, paddingVertical: 11, borderRadius: 14, alignItems: 'center', backgroundColor: gift === a ? c.forest : c.paper }}>
              <T v="label" color={gift === a ? '#fff' : c.ink} style={{ fontFamily: f.bold, fontSize: 13 }}>{fmt(a)}</T>
            </Pressable>
          ))}
        </Row>
        <Btn kind="outline" title={`Donate ${fmt(gift)} DA`} icon="heart" onPress={() => { setRaised((r) => r + gift); show(`Thank you! ${fmt(gift)} DA pledged (demo)`, '🫶'); }} />
      </Card>}

      {!e.done && <Btn
        kind={going ? 'leaf' : 'primary'}
        title={going ? "You're in. See you there" : 'Join this cleanup'}
        icon={going ? 'check' : 'user-plus'}
        onPress={() => { setGoing((g) => !g); if (!going) show("You're in. We'll remind you the day before", '🥳'); }}
      />}
    </Screen>
  );
}
