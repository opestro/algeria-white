import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { distanceKm } from '../../../geo';
import { Map } from '../../../map';
import { Compare, km, SpotFacts } from '../../../parts';
import { useStore } from '../../../store';
import { c, f } from '../../../theme';
import { Btn, Card, Face, Faces, IconBtn, Pill, Row, Screen, T } from '../../../ui';
import { ME, people } from '../../data';
import { avatars } from '../../parts';
import { useMove } from '../../store';

export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { address, show } = useStore();
  const { places, toggleGoing } = useMove();
  const back = () => (router.canGoBack() ? router.back() : router.replace('/places'));
  const p = places.find((x) => x.id === id);
  if (!p) return <Screen><T v="h1">This place is gone</T><Btn title="Back to the map" onPress={back} /></Screen>;
  const going = p.going.includes(ME);
  const need = Math.max(0, p.crew - p.going.length);

  return (
    <Screen
      bottomPad={40}
      footer={!p.clean && (
        <Row gap={10}>
          <Btn kind={going ? 'accent' : 'outline'} icon={going ? 'check' : 'user-plus'} title={going ? "I'm in" : "I'll come"} style={{ flex: 1 }} onPress={() => { toggleGoing(p.id); if (!going) show("You're on the list", '🤝'); }} />
          <Btn title="Clean it now" style={{ flex: 1.2 }} onPress={() => router.push(`/clean/${p.id}`)} />
        </Row>
      )}
    >
      <Row>
        <IconBtn name="arrow-left" label="Back" onPress={back} />
        <View style={{ flex: 1 }}><T v="h2" lines={1}>{p.title}</T><T v="small" color={c.stone} lines={1}>{p.where}</T></View>
        {p.clean ? <Pill icon="check">Clean</Pill> : <Pill bg={c.forest} color={c.lime}>+{p.points} pts</Pill>}
      </Row>

      <Card style={{ padding: 10, gap: 14 }}>
        {p.clean && p.after ? <Compare before={p.photo} after={p.after} /> : (
          <View>
            <Image source={p.photo} style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: 18 }} contentFit="cover" transition={150} />
            <Pill bg="rgba(255,255,255,0.92)" color={c.ink} icon="navigation" style={{ position: 'absolute', left: 10, top: 10 }}>{km(distanceKm(address.at, p))}</Pill>
          </View>
        )}
        <View style={{ paddingHorizontal: 8, paddingBottom: 8, gap: 14 }}>
          <Row>
            <Face emoji={people[p.by].avatar} size={40} />
            <View style={{ flex: 1 }}><T style={{ fontFamily: f.semi }}>{p.note || 'Can someone help with this one?'}</T><T v="small" color={c.stone}>{people[p.by].name}, {p.ago}</T></View>
          </Row>
          <SpotFacts s={p} />
        </View>
      </Card>

      {!p.clean && (
        <Card>
          <Row>
            {p.going.length > 0 && <Faces list={avatars(p.going)} size={38} />}
            <View style={{ flex: 1 }}><T v="h3">{p.going.length ? `${p.going.length} going` : 'Nobody yet, be the first'}</T><T v="small" color={c.stone}>{need ? `${need} more and it's easy` : 'Enough people, go for it!'}</T></View>
          </Row>
        </Card>
      )}
      <View style={{ height: 190, borderRadius: 24, overflow: 'hidden', backgroundColor: c.mist }}>
        <Map focus={p} zoom={16} me={address.at} pins={[{ id: p.id, lat: p.lat, lng: p.lng, emoji: p.clean ? '✨' : p.emoji }]} />
      </View>
    </Screen>
  );
}
