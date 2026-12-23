import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useStore } from '../../../store';
import { c } from '../../../theme';
import { Btn, Card, Faces, Head, Icon, IconBtn, Row, Screen, T, Tile } from '../../../ui';
import { PostCard } from '../../parts';
import { useMove } from '../../store';

export default function Group() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { joined, toggleJoin, show } = useStore();
  const { ranking, posts } = useMove();
  const back = () => (router.canGoBack() ? router.back() : router.replace('/groups'));
  const at = ranking.findIndex((x) => x.id === id);
  const g = ranking[at];
  if (!g) return <Screen><T v="h1">This group is gone</T><Btn title="See all groups" onPress={back} /></Screen>;
  const isIn = joined.includes(g.id);
  const outings = posts.filter((p) => p.groupId === g.id);

  return (
    <Screen footer={<Btn kind={isIn ? 'outline' : 'primary'} icon={isIn ? 'log-out' : 'user-plus'} title={isIn ? 'Leave this group' : 'Join this group'} onPress={() => { toggleJoin(g.id); show(isIn ? `You left ${g.name}` : `Welcome to ${g.name}`, isIn ? '👋' : '🤝'); }} />}>
      <View style={{ backgroundColor: g.color, borderRadius: 28, padding: 18, gap: 18 }}>
        <IconBtn name="arrow-left" label="Back" onPress={back} />
        <Faces list={g.faces} size={56} />
        <View style={{ gap: 4 }}><T v="h1">{g.name}</T><T>{g.about}</T></View>
      </View>
      <Row gap={10}>
        {([['Bags this week', `${g.bags}`, 'trash-2'], ['This week', `#${at + 1}`, 'award'], ['Members', `${g.members + (isIn && !g.joined ? 1 : 0)}`, 'users']] as const).map(([l, n, icon]) => (
          <Card key={l} style={{ flex: 1, padding: 14, gap: 8 }}><Icon name={icon} size={18} color={c.leaf} /><View><T v="h2">{n}</T><T v="label" color={c.stone} lines={1}>{l === 'Bags this week' ? 'Bags' : l === 'This week' ? 'Place' : l}</T></View></Card>
        ))}
      </Row>
      <Card>
        <Row><Tile emoji="⏰" bg={c.sand} /><View style={{ flex: 1 }}><T v="h3">{g.meet}</T><T v="small" color={c.stone}>Every week. Bring gloves and water.</T></View></Row>
      </Card>
      {outings.length > 0 && <Head title="Last cleanups" />}
      {outings.map((p) => <PostCard key={p.id} p={p} />)}
    </Screen>
  );
}
