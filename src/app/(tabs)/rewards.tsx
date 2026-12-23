import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { badges, flexyOptions, leaders, me, POINTS_PER_DA, rewards } from '../../data';
import { Mark } from '../../logo';
import { useStore } from '../../store';
import { c, f } from '../../theme';
import { Btn, Card, Divider, Emoji, Face, fmt, Head, Icon, Row, Screen, T, Tile } from '../../ui';

export default function Rewards() {
  const { points, spend, show } = useStore();
  const [amount, setAmount] = useState(flexyOptions[0]);
  const [phone, setPhone] = useState(me.phone);
  const cost = amount * POINTS_PER_DA;
  const podium = [leaders[1], leaders[0], leaders[2]];

  const buy = (pts: number, what: string) => (spend(pts) ? show(`${what} is yours`, '🎁') : show(`You need ${fmt(pts - points)} more points`, '😅'));

  return (
    <Screen>
      <T v="h1">Rewards</T>

      <View style={{ backgroundColor: c.forest, borderRadius: 28, padding: 20, overflow: 'hidden' }}>
        <View style={{ position: 'absolute', right: -30, top: -40, opacity: 0.08 }}><Mark size={200} dark /></View>
        <Row style={{ justifyContent: 'space-between' }}>
          <View style={{ flex: 1, gap: 2 }}>
            <T v="label" color="rgba(255,255,255,0.6)">Your balance</T>
            <T v="display" color="#fff" style={{ fontSize: 44, lineHeight: 50 }}>{fmt(points)}</T>
            <T v="small" color={c.lime}>points · ≈ {fmt(Math.floor(points / POINTS_PER_DA))} DA of Flexy</T>
          </View>
          <Emoji e="🪙" size={80} play />
        </Row>
      </View>

      <Card style={{ gap: 16 }}>
        <Row>
          <Tile emoji="⚡" bg={c.sand} size={46} />
          <View style={{ flex: 1 }}>
            <T v="h3">Flexy recharge</T>
            <T v="small" color={c.stone}>Ooredoo · Djezzy · Mobilis</T>
          </View>
        </Row>
        <Row gap={8}>
          {flexyOptions.map((a) => {
            const on = amount === a;
            return (
              <Pressable key={a} onPress={() => setAmount(a)} style={{ flex: 1, paddingVertical: 12, borderRadius: 16, alignItems: 'center', backgroundColor: on ? c.forest : c.paper }}>
                <T v="h3" color={on ? '#fff' : c.ink}>{a} DA</T>
                <T v="label" color={on ? c.lime : c.stone}>{fmt(a * POINTS_PER_DA)} pts</T>
              </Pressable>
            );
          })}
        </Row>
        <Row gap={10} style={{ backgroundColor: c.paper, borderRadius: 16, paddingHorizontal: 16, height: 52 }}>
          <Icon name="smartphone" size={18} color={c.stone} />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="Phone number"
            placeholderTextColor={c.pebble}
            style={{ flex: 1, height: '100%', fontFamily: f.semi, fontSize: 16, color: c.ink }}
          />
        </Row>
        <Btn title={`Send ${amount} DA`} icon="zap" disabled={phone.replace(/\D/g, '').length !== 10} onPress={() => buy(cost, `${amount} DA Flexy to ${phone}`)} />
      </Card>

      <Head title="Spend your points" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {rewards.map((r) => (
          <Card key={r.id} style={{ width: '47.5%', flexGrow: 1, gap: 12 }} onPress={() => buy(r.pts, r.name)}>
            <View style={{ height: 92, borderRadius: 16, backgroundColor: r.color, alignItems: 'center', justifyContent: 'center' }}>
              <Emoji e={r.emoji} size={50} />
            </View>
            <View style={{ gap: 2 }}>
              <T v="h3">{r.name}</T>
              <Row gap={4}>
                <Emoji e="🪙" size={14} />
                <T v="label" color={points >= r.pts ? c.leaf : c.stone} style={{ fontFamily: f.bold }}>{fmt(r.pts)}</T>
              </Row>
            </View>
          </Card>
        ))}
      </View>

      <Head title="Badges" />
      <Card style={{ paddingHorizontal: 10 }}>
        <Row gap={0} style={{ justifyContent: 'space-between' }}>
          {badges.map((b) => (
            <View key={b.name} style={{ alignItems: 'center', flex: 1, gap: 6, opacity: b.locked ? 0.35 : 1 }}>
              <Face emoji={b.emoji} size={50} bg={c.paper} />
              <T v="label" style={{ textAlign: 'center', fontSize: 11 }}>{b.name}</T>
            </View>
          ))}
        </Row>
      </Card>

      <Head title={`Leaderboard · ${me.hood}`} />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={{ backgroundColor: c.forest, paddingTop: 22, paddingHorizontal: 12 }}>
          <Row gap={8} style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
            {podium.map((p, i) => {
              const rank = [2, 1, 3][i];
              return (
                <View key={p.name} style={{ alignItems: 'center', flex: 1 }}>
                  {rank === 1 && <Emoji e="👑" size={30} play />}
                  <Face emoji={p.avatar} size={rank === 1 ? 64 : 52} bg="#fff" ring={rank === 1 ? c.lime : 'rgba(255,255,255,0.3)'} play={rank === 1} />
                  <T v="h3" color="#fff" style={{ marginTop: 6 }}>{p.name}</T>
                  <T v="label" color={c.lime}>{fmt(p.pts)}</T>
                  <View style={{ marginTop: 8, width: '100%', height: [70, 104, 52][i], backgroundColor: rank === 1 ? c.lime : 'rgba(255,255,255,0.1)', borderTopLeftRadius: 14, borderTopRightRadius: 14, alignItems: 'center', paddingTop: 10 }}>
                    <T v="h1" color={rank === 1 ? c.forest : '#fff'}>{rank}</T>
                  </View>
                </View>
              );
            })}
          </Row>
        </View>
        <View style={{ paddingHorizontal: 18, paddingVertical: 6 }}>
          {leaders.slice(3).map((l, i) => (
            <View key={l.name}>
              {i > 0 && <Divider />}
              <Row style={{ paddingVertical: 12 }}>
                <T v="h3" color={c.stone} style={{ width: 18 }}>{i + 4}</T>
                <Face emoji={l.avatar} size={38} bg={[c.clay, c.sand, c.sage][i]} />
                <T v="h3" style={{ flex: 1 }}>{l.name}{l.me ? ' · you' : ''}</T>
                <T v="h3" color={l.me ? c.leaf : c.ink}>{fmt(l.me ? points : l.pts)}</T>
              </Row>
            </View>
          ))}
        </View>
      </Card>
    </Screen>
  );
}
