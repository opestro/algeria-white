import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { me } from '../../../data';
import { distanceKm } from '../../../geo';
import { Mark } from '../../../logo';
import { km } from '../../../parts';
import { useStore } from '../../../store';
import { c } from '../../../theme';
import { Btn, Card, Emoji, Face, fmt, Head, Pill, Row, Screen, T } from '../../../ui';
import { PostCard, Streak } from '../../parts';
import { useMove } from '../../store';

export default function Feed() {
  const { points, address } = useStore();
  const { posts, places, streak } = useMove();
  const near = places.filter((p) => !p.clean).map((p) => ({ ...p, dist: distanceKm(address.at, p) })).sort((a, b) => a.dist - b.dist);

  return (
    <Screen>
      <Pressable accessibilityRole="link" accessibilityLabel="Your profile" onPress={() => router.push('/me')}>
        <Row>
          <Face emoji={me.avatar} size={48} bg={c.clay} play />
          <View style={{ flex: 1 }}>
            <T v="small" color={c.stone}>Salam,</T>
            <T v="h2">{me.name}</T>
          </View>
          <Row gap={6} style={{ backgroundColor: '#fff', borderRadius: 999, paddingLeft: 10, paddingRight: 14, height: 44 }}><Emoji e="🪙" size={22} /><T v="h3">{fmt(points)}</T></Row>
        </Row>
      </Pressable>

      <View style={{ backgroundColor: c.forest, borderRadius: 28, padding: 20, overflow: 'hidden', gap: 18 }}>
        <View style={{ position: 'absolute', right: -40, bottom: -50, opacity: 0.08 }}><Mark size={220} dark /></View>
        <Row style={{ alignItems: 'flex-start' }}>
          <View style={{ flex: 1, gap: 4 }}>
            <T v="h1" color="#fff">{streak.weeks} weeks in a row</T>
            <T v="small" color="rgba(255,255,255,0.75)">{streak.thisWeek ? 'This week is done. See you next week!' : `Clean one place by Friday to make it ${streak.weeks + 1}.`}</T>
          </View>
          <Emoji e="🔥" size={56} play />
        </Row>
        <Streak dark />
        <Btn kind="accent" icon="map-pin" title={streak.thisWeek ? 'Clean one more' : 'Find a place to clean'} onPress={() => router.navigate('/places')} />
      </View>

      <Head title="Needs cleaning near you" action="Map" onAction={() => router.navigate('/places')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingVertical: 4 }}>
        {near.map((s) => (
          <Card key={s.id} style={{ width: 176, padding: 10, gap: 10 }} onPress={() => router.push(`/place/${s.id}`)}>
            <View style={{ height: 110, borderRadius: 16, overflow: 'hidden' }}>
              <Image source={s.photo} style={{ width: '100%', height: '100%' }} contentFit="cover" />
              <View style={{ position: 'absolute', left: 8, top: 8, width: 34, height: 34, borderRadius: 17, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}><Emoji e={s.emoji} size={20} /></View>
            </View>
            <View style={{ paddingHorizontal: 4, gap: 2 }}><T v="h3" lines={1}>{s.title}</T><T v="small" color={c.stone} lines={1}>{s.where}</T></View>
            <Row style={{ justifyContent: 'space-between', paddingHorizontal: 4, paddingBottom: 4 }}><Pill>+{s.points}</Pill><T v="label" color={c.stone}>{km(s.dist)}</T></Row>
          </Card>
        ))}
      </ScrollView>

      <Head title="What neighbours did" />
      {posts.map((p) => <PostCard key={p.id} p={p} />)}
    </Screen>
  );
}
