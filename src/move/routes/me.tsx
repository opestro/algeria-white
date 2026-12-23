import { router } from 'expo-router';
import { View } from 'react-native';
import { me } from '../../data';
import { useStore } from '../../store';
import { c } from '../../theme';
import { Card, Emoji, Face, fmt, Head, Icon, IconBtn, Row, Screen, T } from '../../ui';
import { ME } from '../data';
import { PostCard, Streak } from '../parts';
import { useMove } from '../store';

export default function Me() {
  const { points } = useStore();
  const { mine, streak, posts, myGroup } = useMove();
  const badges = [['🧹', 'First clean', true], ['🌊', 'Beach saver', true], ['🔥', '4 weeks', streak.weeks >= 4], ['💎', '100 bags', mine.bags >= 100]] as const;
  const own = posts.filter((p) => p.by === ME);

  return (
    <Screen bottomPad={40}>
      <IconBtn name="arrow-left" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
      <View style={{ alignItems: 'center', gap: 4, marginTop: -46 }}>
        <Face emoji={me.avatar} size={112} bg={c.clay} ring="#fff" play />
        <T v="h1" style={{ marginTop: 8 }}>{me.name}</T>
        <T v="small" color={c.stone}>{myGroup?.name ?? me.hood}</T>
      </View>
      <Row gap={10}>
        {([['Points', fmt(points), 'award'], ['Bags', `${mine.bags}`, 'trash-2'], ['Cleanups', `${mine.cleanups}`, 'check-circle']] as const).map(([l, n, icon]) => (
          <Card key={l} style={{ flex: 1, padding: 14, gap: 8 }}><Icon name={icon} size={18} color={c.leaf} /><View><T v="h2">{n}</T><T v="label" color={c.stone}>{l}</T></View></Card>
        ))}
      </Row>
      <Card style={{ gap: 16 }}>
        <Row gap={8}><Emoji e="🔥" size={26} play /><T v="h3">{streak.weeks} weeks in a row</T></Row>
        <Streak />
      </Card>
      <Card>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          {badges.map(([e, name, got]) => (
            <View key={name} style={{ flex: 1, alignItems: 'center', gap: 6 }}><View style={{ opacity: got ? 1 : 0.3 }}><Face emoji={e} size={54} bg={c.sand} /></View><T v="label" color={got ? c.ink : c.stone} style={{ textAlign: 'center' }}>{name}</T></View>
          ))}
        </Row>
      </Card>
      {own.length > 0 && <Head title="My posts" />}
      {own.map((p) => <PostCard key={p.id} p={p} />)}
    </Screen>
  );
}
