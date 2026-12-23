import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { LatLng } from '../../../data';
import { distanceKm } from '../../../geo';
import { Map } from '../../../map';
import { km, NAV_HEIGHT, useNavBottom } from '../../../parts';
import { useStore } from '../../../store';
import { c, lift } from '../../../theme';
import { Card, Emoji, IconBtn, Pill, Row, T } from '../../../ui';
import { useMove } from '../../store';

const GAP = 10, PAD = 20;

export default function Places() {
  const { places } = useMove();
  const { address } = useStore();
  const { top } = useSafeAreaInsets();
  const navBottom = useNavBottom();
  const cardW = Math.min(useWindowDimensions().width - PAD * 2 - 24, 360);
  const list = places.map((p) => ({ ...p, dist: distanceKm(address.at, p) })).sort((a, b) => Number(!!a.clean) - Number(!!b.clean) || a.dist - b.dist);
  const messy = list.filter((p) => !p.clean).length;
  const [picked, setPicked] = useState<string>();
  const [focus, setFocus] = useState<LatLng>(address.at);
  const cards = useRef<ScrollViewInstance>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const auto = useRef(false);
  useEffect(() => () => clearTimeout(settle.current), []);

  const pick = (id: string, scroll = true) => {
    const i = list.findIndex((p) => p.id === id);
    if (i < 0 || id === picked) return;
    setPicked(id);
    setFocus({ lat: list[i].lat, lng: list[i].lng });
    if (!scroll) return;
    // our own scroll must not pick another card
    auto.current = true;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => { auto.current = false; }, 800);
    cards.current?.scrollTo({ x: i * (cardW + GAP), animated: true });
  };
  // react-native-web never fires onMomentumScrollEnd, so wait for scrolling to go quiet instead
  const onSwipe = (x: number) => {
    if (auto.current) return;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => { const p = list[Math.round(x / (cardW + GAP))]; if (p) pick(p.id, false); }, 140);
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.mist }}>
      <Map
        focus={focus} zoom={15} me={address.at} selected={picked} onPick={pick}
        pins={list.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, emoji: p.clean ? '✨' : p.emoji, label: p.clean ? 'Clean' : `+${p.points}`, tone: p.clean ? { bg: c.leaf, fg: '#fff' } : undefined }))}
      />
      <Row style={{ position: 'absolute', top: top + 8, left: PAD, right: PAD, zIndex: 1000, justifyContent: 'space-between' }}>
        <Row gap={8} style={{ backgroundColor: '#fff', borderRadius: 999, height: 46, paddingLeft: 12, paddingRight: 18, ...lift }}>
          <Emoji e={messy ? '🧹' : '🎉'} size={24} />
          <T v="h3">{messy ? `${messy} ${messy === 1 ? 'place needs' : 'places need'} you` : 'All clean around you'}</T>
        </Row>
        <IconBtn name="crosshair" label="Back to my area" onPress={() => { setPicked(undefined); setFocus({ ...address.at }); }} />
      </Row>

      <ScrollView
        ref={cards} horizontal showsHorizontalScrollIndicator={false} snapToInterval={cardW + GAP} decelerationRate="fast"
        style={{ position: 'absolute', left: 0, right: 0, bottom: navBottom + NAV_HEIGHT, zIndex: 1000 }} contentContainerStyle={{ paddingHorizontal: PAD, paddingVertical: 14, gap: GAP }}
        scrollEventThrottle={32} onScroll={(e) => onSwipe(e.nativeEvent.contentOffset.x)}
      >
        {list.map((p) => {
          const need = Math.max(0, p.crew - p.going.length);
          return (
            <Card key={p.id} style={{ width: cardW, padding: 10, ...lift }} onPress={() => router.push(`/place/${p.id}`)}>
              <Row gap={14}>
                <Image source={p.after ?? p.photo} style={{ width: 104, height: 104, borderRadius: 16 }} contentFit="cover" />
                <View style={{ flex: 1, gap: 3 }}>
                  <T v="h3" lines={1}>{p.title}</T>
                  <T v="small" color={c.stone} lines={1}>{km(p.dist)}, about {p.area} m²</T>
                  <Row gap={6} style={{ marginTop: 10 }}>
                    {p.clean ? <Pill icon="check">Cleaned</Pill> : <><Pill>+{p.points}</Pill><Pill bg={need ? c.clay : c.sage} color={need ? c.clayDeep : c.sageDeep} icon="users">{need ? `${need} needed` : 'Ready'}</Pill></>}
                  </Row>
                </View>
              </Row>
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
}
