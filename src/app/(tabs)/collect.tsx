import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { materials, me, pastPickups, POINTS_PER_KG, week, type MaterialId } from '../../data';
import { useStore } from '../../store';
import { c, f } from '../../theme';
import { Btn, Card, Divider, Emoji, Emojis, Head, Icon, IconBtn, Pill, Row, Screen, T, Tile } from '../../ui';

const empty: Record<MaterialId, number> = { plastic: 0, glass: 0, paper: 0, metal: 0 };

export default function Collect() {
  const { signal, sendSignal, cancelSignal, show, address } = useStore();
  const [bags, setBags] = useState(signal ?? { ...empty, plastic: 2.5 });
  const [photos, setPhotos] = useState<Partial<Record<MaterialId, boolean>>>({});
  const total = Object.values(bags).reduce((a, b) => a + b, 0);
  const step = (id: MaterialId, d: number) => setBags((b) => ({ ...b, [id]: Math.max(0, +(b[id] + d).toFixed(1)) }));

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <T v="h1">Collect</T>
          <T color={c.stone}>Sort, bag, and let the truck know.</T>
        </View>
        <IconBtn name="calendar" />
      </Row>

      <Card style={{ paddingHorizontal: 10, paddingVertical: 14 }}>
        <Row gap={0} style={{ justifyContent: 'space-between' }}>
          {week.map((d) => (
            <View key={d.d} style={{ alignItems: 'center', gap: 8, flex: 1 }}>
              <T v="label" color={d.pickup ? c.forest : c.stone} style={d.pickup && { fontFamily: f.bold }}>{d.d}</T>
              <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: d.pickup ? c.forest : 'transparent' }}>
                {d.pickup ? <Icon name="truck" size={17} color={c.lime} /> : <T v="h3" color={c.ink}>{d.n}</T>}
              </View>
            </View>
          ))}
        </Row>
      </Card>

      {signal ? (
        <Card style={{ alignItems: 'center', gap: 12, paddingVertical: 26 }}>
          <Emoji e="🎉" size={80} play />
          <T v="h2" style={{ textAlign: 'center' }}>Signal sent</T>
          <T color={c.stone} style={{ textAlign: 'center', marginTop: -6 }}>The truck passes {me.hood} on Thursday, 9:00 – 12:00.</T>
          <Row gap={8} style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            {materials.filter((m) => signal[m.id]).map((m) => (
              <Row key={m.id} gap={6} style={{ backgroundColor: m.soft, borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12 }}>
                <Emoji e={m.emoji} size={18} />
                <T v="label" color={m.color} style={{ fontFamily: f.bold }}>{signal[m.id]} kg</T>
              </Row>
            ))}
          </Row>
          <Pill icon="info" bg={c.paper} color={c.stone}>Points land after the team weighs your bags</Pill>
          <Btn kind="outline" title="Change my bags" icon="edit-2" onPress={cancelSignal} style={{ alignSelf: 'stretch', marginTop: 4 }} />
        </Card>
      ) : (
        <>
          <Head title="What's in your bags" />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {materials.map((m) => {
              const on = bags[m.id] > 0;
              return (
                <Card key={m.id} style={{ width: '47.5%', flexGrow: 1, gap: 14, borderWidth: 1.5, borderColor: on ? m.color + '55' : 'transparent' }}>
                  <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Tile emoji={m.emoji} bg={m.soft} size={52} />
                    <Pressable onPress={() => setPhotos((p) => ({ ...p, [m.id]: !p[m.id] }))} hitSlop={8} style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: photos[m.id] ? c.leaf : c.paper, alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name={photos[m.id] ? 'check' : 'camera'} size={16} color={photos[m.id] ? '#fff' : c.stone} />
                    </Pressable>
                  </Row>
                  <T v="h3">{m.name}</T>
                  <Row gap={6} style={{ justifyContent: 'space-between' }}>
                    <Stepper icon="minus" onPress={() => step(m.id, -0.5)} />
                    <T v="h3" lines={1} style={{ fontSize: 18 }}>{bags[m.id]}<T v="label" color={c.stone}> kg</T></T>
                    <Stepper icon="plus" onPress={() => step(m.id, 0.5)} filled />
                  </Row>
                </Card>
              );
            })}
          </View>

          <Card style={{ gap: 16 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <View>
                <T v="label" color={c.stone}>Total</T>
                <T v="h1">{total.toFixed(1)} kg</T>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <T v="label" color={c.stone}>You could earn</T>
                <Row gap={6}>
                  <T v="h1" color={c.leaf}>+{Math.round(total * POINTS_PER_KG)}</T>
                  <Emoji e="🪙" size={24} />
                </Row>
              </View>
            </Row>
            <Btn title="Signal the collectors" icon="send" disabled={!total} onPress={() => { sendSignal(bags); show('Collectors notified. See you Thursday!', '🚚'); }} />
            <Pressable onPress={() => router.push('/address')} hitSlop={6}>
              <Row gap={6} style={{ justifyContent: 'center' }}>
                <Icon name="map-pin" size={13} color={c.stone} />
                <T v="small" color={c.stone} lines={1} style={{ flexShrink: 1 }}>{address.text}</T>
                <T v="small" color={c.leaf} style={{ fontFamily: f.bold }}>Change</T>
              </Row>
            </Pressable>
          </Card>
        </>
      )}

      <Head title="Past pickups" />
      <Card style={{ paddingVertical: 6 }}>
        {pastPickups.map((p, i) => (
          <View key={p.date}>
            {i > 0 && <Divider />}
            <Row style={{ paddingVertical: 14 }}>
              <View style={{ width: 70 }}><Emojis list={p.emoji} size={20} /></View>
              <View style={{ flex: 1 }}>
                <T v="h3">{p.date}</T>
                <T v="small" color={c.stone}>{p.kg} kg collected</T>
              </View>
              <Pill>+{p.pts} pts</Pill>
            </Row>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

function Stepper({ icon, onPress, filled }: { icon: 'plus' | 'minus'; onPress: () => void; filled?: boolean }) {
  return (
    <Pressable onPress={onPress} hitSlop={6} style={({ pressed }) => ({ width: 34, height: 34, borderRadius: 17, backgroundColor: filled ? c.forest : 'transparent', borderWidth: 1.5, borderColor: filled ? c.forest : c.line, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}>
      <Icon name={icon} size={16} color={filled ? '#fff' : c.ink} />
    </Pressable>
  );
}
