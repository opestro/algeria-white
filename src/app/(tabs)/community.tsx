import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { groups } from '../../data';
import { EventList } from '../../parts';
import { useStore } from '../../store';
import { c, f } from '../../theme';
import { Btn, Card, Emoji, Emojis, Face, Faces, fmt, Icon, IconBtn, Pill, Row, Screen, Segments, T } from '../../ui';

const segs = ['Feed', 'Groups', 'Events'] as const;

export default function Community() {
  const [seg, setSeg] = useState<(typeof segs)[number]>('Feed');
  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <T v="h1">Squad</T>
          <T color={c.stone}>Your neighbours, cleaning together.</T>
        </View>
        <IconBtn name="search" />
      </Row>
      <Segments items={segs} value={seg} onChange={setSeg} />
      {seg === 'Feed' ? <Feed /> : seg === 'Groups' ? <Groups /> : <EventList />}
    </Screen>
  );
}

function Feed() {
  const { feed, react } = useStore();
  const [popped, setPopped] = useState<string>();
  return feed.map((p, i) => (
    <Card key={p.id} style={{ gap: 14 }}>
      <Row>
        <Face emoji={p.avatar} bg={[c.sand, c.sage, c.clay, c.mist][i % 4]} />
        <View style={{ flex: 1 }}>
          <T v="h3">{p.user}</T>
          <T v="small" color={c.stone}>{p.place} · {p.ago}</T>
        </View>
        <Pill icon="trash-2">{p.kg} kg</Pill>
      </Row>
      <T>{p.text}</T>
      <Row gap={8}>
        {([['Before', p.before, c.clay], ['After', p.after, c.sage]] as const).map(([label, scene, bg]) => (
          <View key={label} style={{ flex: 1, height: 116, borderRadius: 18, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
            <Emojis list={scene} size={30} />
            <View style={{ position: 'absolute', left: 10, top: 10, backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 }}>
              <T v="label" style={{ fontFamily: f.bold, fontSize: 11 }}>{label}</T>
            </View>
          </View>
        ))}
      </Row>
      <Row gap={8}>
        {Object.entries(p.reactions).map(([e, n]) => {
          const key = p.id + e;
          const on = popped === key;
          return (
            <Pressable key={e} onPress={() => { react(p.id, e); setPopped(key); }} style={({ pressed }) => ({ flexDirection: 'row', gap: 6, alignItems: 'center', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: on ? c.sage : c.paper, transform: [{ scale: pressed ? 1.08 : 1 }] })}>
              <Emoji e={e} size={18} play={on} />
              <T v="label" style={{ fontFamily: f.bold }}>{n}</T>
            </Pressable>
          );
        })}
        <View style={{ flex: 1 }} />
        <Icon name="share" size={18} color={c.stone} />
      </Row>
    </Card>
  ));
}

function Groups() {
  const { joined, toggleJoin, show } = useStore();
  return (
    <>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {groups.map((g) => {
          const isIn = joined.includes(g.id);
          return (
            <Card key={g.id} style={{ width: '47.5%', flexGrow: 1, gap: 10 }}>
              <View style={{ backgroundColor: g.color, borderRadius: 16, padding: 12, alignItems: 'flex-start' }}>
                <Faces list={g.faces.slice(0, 4)} />
              </View>
              <T v="h3" lines={2}>{g.name}</T>
              <T v="small" color={c.stone}>{g.members + (isIn && !g.joined ? 1 : 0)} members · {fmt(g.kg)} kg</T>
              <Btn small kind={isIn ? 'outline' : 'primary'} icon={isIn ? 'check' : 'plus'} title={isIn ? 'Joined' : 'Join'} onPress={() => { toggleJoin(g.id); if (!isIn) show(`Welcome to ${g.name}`, '🤝'); }} />
            </Card>
          );
        })}
      </View>
      <Btn kind="outline" title="Create a squad" icon="plus-circle" onPress={() => show('Coming soon', '⏳')} />
    </>
  );
}
