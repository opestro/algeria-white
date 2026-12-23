import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useStore } from '../../../store';
import { c } from '../../../theme';
import { Bar, Btn, Card, Divider, Emoji, Faces, Head, Pill, Row, Screen, T } from '../../../ui';
import { useMove } from '../../store';

export default function Groups() {
  const { joined, toggleJoin, show } = useStore();
  const { ranking, myGroup } = useMove();
  const at = ranking.findIndex((g) => g.id === myGroup?.id);
  const ahead = ranking[at - 1];
  const headline = !myGroup ? 'Join a group to play' : ahead ? `${ahead.bags - ranking[at].bags + 1} bags to pass ${ahead.name}` : 'You are first. Hold on!';

  return (
    <Screen>
      <View>
        <T v="h1">Groups</T>
        <T color={c.stone}>Your neighbours, cleaning together.</T>
      </View>

      <Card style={{ gap: 6 }}>
        <Row>
          <View style={{ flex: 1, gap: 2 }}>
            <T v="label" color={c.stone}>Bags this week, ends Friday night</T>
            <T v="h2">{headline}</T>
          </View>
          <Emoji e="🏆" size={48} play />
        </Row>
        {ranking.map((g, i) => {
          const mine = g.id === myGroup?.id;
          return (
            <View key={g.id}>
              {i > 0 && <Divider />}
              <Pressable accessibilityRole="link" onPress={() => router.push(`/group/${g.id}`)}>
                <Row style={{ paddingVertical: 12 }}>
                  <View style={{ width: 26, alignItems: 'center' }}>{i < 3 ? <Emoji e={['🥇', '🥈', '🥉'][i]} size={26} /> : <T v="h3" color={c.stone}>{i + 1}</T>}</View>
                  <View style={{ flex: 1, gap: 7 }}>
                    <T v="h3" lines={1}>{g.name}</T>
                    <Bar value={g.bags / ranking[0].bags} color={mine ? c.leaf : c.pebble} bg={c.paper} />
                  </View>
                  <T v="h3" color={mine ? c.leaf : c.ink} style={{ width: 30, textAlign: 'right' }}>{g.bags}</T>
                </Row>
              </Pressable>
            </View>
          );
        })}
      </Card>

      <Head title="All groups" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {[...ranking].sort((a, b) => a.id.localeCompare(b.id)).map((g) => {
          const isIn = joined.includes(g.id);
          return (
            <Card key={g.id} style={{ width: '47.5%', flexGrow: 1, gap: 10 }} onPress={() => router.push(`/group/${g.id}`)}>
              <View style={{ backgroundColor: g.color, borderRadius: 16, padding: 12, alignItems: 'flex-start' }}><Faces list={g.faces.slice(0, 4)} /></View>
              <View style={{ flex: 1, gap: 4 }}><T v="h3" lines={2}>{g.name}</T><T v="small" color={c.stone}>{g.members + (isIn && !g.joined ? 1 : 0)} members</T></View>
              {isIn ? <Pill icon="check">Joined</Pill> : <Btn small icon="plus" title="Join" onPress={() => { toggleJoin(g.id); show(`Welcome to ${g.name}`, '🤝'); }} />}
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
