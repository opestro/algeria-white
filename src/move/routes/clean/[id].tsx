import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Slot } from '../../../parts';
import { c, f } from '../../../theme';
import { Btn, Card, Emoji, IconBtn, Row, Screen, T, Tile } from '../../../ui';
import { POINTS_PER_BAG, type Photo } from '../../data';
import { Streak, usePhoto } from '../../parts';
import { pointsFor, useMove } from '../../store';

export default function Clean() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { places, finish, streak, ranking, myGroup } = useMove();
  const { top, bottom } = useSafeAreaInsets();
  const [after, setAfter] = useState<Photo>();
  const [bags, setBags] = useState(1);
  const [text, setText] = useState('');
  const [won, setWon] = useState<number>();
  const getPhoto = usePhoto(setAfter);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/places'));
  const p = places.find((x) => x.id === id);
  if (!p) return <Screen><T v="h1">This place is gone</T><Btn title="Back to the map" onPress={back} /></Screen>;

  if (won !== undefined) {
    const at = ranking.findIndex((g) => g.id === myGroup?.id);
    return (
      <View style={{ flex: 1, backgroundColor: c.forest, paddingTop: top + 20, paddingBottom: bottom + 16, paddingHorizontal: 20, alignItems: 'center' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 480, justifyContent: 'center', gap: 22 }}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Emoji e="🥳" size={120} play />
            <T v="display" color={c.lime} style={{ fontSize: 56, lineHeight: 64 }}>+{won}</T>
            <T v="h2" color="#fff" style={{ textAlign: 'center' }}>{p.title} is clean. Sahit!</T>
          </View>
          <View style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 24, padding: 18, gap: 16 }}>
            <Row gap={8}><Emoji e="🔥" size={28} play /><T v="h3" color="#fff">{streak.weeks} weeks in a row</T></Row>
            <Streak dark />
          </View>
          {myGroup && (
            <Row style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 24, padding: 18 }}>
              <Emoji e={['🥇', '🥈', '🥉'][at] ?? '💪'} size={36} />
              <View style={{ flex: 1 }}><T v="h3" color="#fff">{myGroup.name}</T><T v="small" color="rgba(255,255,255,0.75)">Number {at + 1} this week with {ranking[at].bags} bags</T></View>
            </Row>
          )}
        </View>
        <Btn kind="accent" title="See it in the feed" style={{ width: '100%', maxWidth: 480 }} onPress={() => router.dismissTo('/')} />
      </View>
    );
  }

  return (
    <Screen footer={<Btn icon={after ? 'send' : 'camera'} title={after ? `Share it, +${pointsFor(p, bags)} points` : 'Take the after photo'} onPress={() => (after ? setWon(finish(p, after, bags, text.trim())) : getPhoto('camera'))} />}>
      <Row>
        <IconBtn name="x" label="Close" onPress={back} />
        <View style={{ flex: 1 }}><T v="h2" lines={1}>{p.title}</T><T v="small" color={c.stone}>Clean it, then show it.</T></View>
      </Row>

      <Card style={{ gap: 14 }}>
        <Row gap={10}>
          <Slot label="Before" taken height={170}><Image source={p.photo} style={{ width: '100%', height: '100%' }} contentFit="cover" /></Slot>
          <Slot label="After" taken={!!after} height={170} bg={c.sage} onPress={() => getPhoto('camera')}>{after && <Image source={after} style={{ width: '100%', height: '100%' }} contentFit="cover" />}</Slot>
        </Row>
        <T v="small" color={c.stone}>Stand in the same spot as the first photo.</T>
        <Btn small kind="outline" icon="image" title={after ? 'Choose another photo' : 'Choose from my photos'} onPress={() => getPhoto('library')} />
      </Card>

      <Card>
        <Row>
          <Tile emoji="🗑️" bg={c.sand} />
          <View style={{ flex: 1 }}><T v="h3">{bags} {bags === 1 ? 'bag' : 'bags'}</T><T v="small" color={c.stone}>+{POINTS_PER_BAG} points each</T></View>
          <View style={{ backgroundColor: c.paper, borderRadius: 999, flexDirection: 'row' }}>
            <View style={{ opacity: bags > 1 ? 1 : 0.35 }}><IconBtn name="minus" label="Remove a bag" onPress={() => setBags((b) => Math.max(1, b - 1))} /></View>
            <View style={{ width: 8 }} />
            <IconBtn name="plus" label="Add a bag" onPress={() => setBags((b) => b + 1)} />
          </View>
        </Row>
      </Card>

      <Card>
        <TextInput value={text} onChangeText={setText} multiline maxLength={200} accessibilityLabel="Say something to the neighbours" placeholder="Say something to the neighbours" placeholderTextColor={c.stone} style={{ minHeight: 60, fontFamily: f.body, fontSize: 16, color: c.ink, textAlignVertical: 'top' }} />
      </Card>
    </Screen>
  );
}
