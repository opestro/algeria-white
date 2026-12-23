import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Compare } from '../parts';
import { events } from '../data';
import { useStore } from '../store';
import { c, f } from '../theme';
import { Btn, Card, Emoji, Face, Faces, Icon, Pill, Row, T } from '../ui';
import { CHEERS, groups, people, type Photo, type Post } from './data';
import { getPhoto } from './photo';
import { useMove } from './store';

export const avatars = (ids: string[]) => ids.map((id) => people[id].avatar);

/** Opens the camera or the gallery and explains itself if it can't. */
export function usePhoto(onPhoto: (p: Photo) => void) {
  const { show } = useStore();
  return async (from: 'camera' | 'library') => {
    const p = await getPhoto(from);
    if (typeof p === 'string') show(p, '📸');
    else if (p) onPhoto(p);
  };
}

/** One circle per week. `dark` is for forest surfaces. */
export function Streak({ dark }: { dark?: boolean }) {
  const { streak } = useMove();
  const next = streak.weeks + (streak.thisWeek ? 0 : 1);
  return (
    <Row gap={8} style={{ justifyContent: 'space-between' }}>
      {Array.from({ length: 6 }, (_, i) => {
        const week = i + 1, done = week <= streak.weeks, now = !done && week === next;
        return (
          <View key={week} style={{ alignItems: 'center', gap: 6 }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? c.lime : dark ? 'rgba(255,255,255,0.08)' : c.paper, borderWidth: now ? 2 : 0, borderStyle: 'dashed', borderColor: dark ? c.lime : c.leaf }}>
              {done ? <Icon name="check" size={19} color={c.forest} /> : now ? <Emoji e="🧹" size={20} /> : null}
            </View>
            <T v="label" color={dark ? (done || now ? '#fff' : 'rgba(255,255,255,0.6)') : done || now ? c.ink : c.stone} style={{ fontSize: 11 }}>{week === next && !streak.thisWeek ? 'Now' : `Wk ${week}`}</T>
          </View>
        );
      })}
    </Row>
  );
}

export function PostCard({ p }: { p: Post }) {
  const { cheer, places } = useMove();
  const place = places.find((x) => x.id === p.placeId);
  const event = events.find((e) => e.id === p.eventId);
  const group = groups.find((g) => g.id === p.groupId);
  const need = place ? Math.max(0, place.crew - place.going.length) : 0;
  const bgs: Record<string, string> = { amine: c.clay, yasmine: c.sand, karim: c.mist, nour: c.sage, lydia: c.lilac, rachid: c.sand, kids: c.sage };

  return (
    <Card style={{ gap: 14 }}>
      <Row>
        <Face emoji={people[p.by].avatar} bg={bgs[p.by]} />
        <View style={{ flex: 1 }}>
          <T v="h3" lines={1}>{people[p.by].name}<T v="small" color={c.stone}>{`  ${p.ago}`}</T></T>
          <T v="small" color={c.stone} lines={1}>{group ? group.name : p.where}</T>
        </View>
      </Row>
      <T>{p.text}</T>
      <View>
        {p.after
          ? <Compare before={p.photo} after={p.after} />
          : <Pressable disabled={!place} accessibilityRole={place ? 'link' : 'image'} accessibilityLabel={place ? `Open ${place.title}` : `Photo from ${p.where}`} onPress={() => place && router.push(`/place/${place.id}`)}><Image source={p.photo} style={{ width: '100%', aspectRatio: place ? 4 / 3 : 1, borderRadius: 18 }} contentFit="cover" /></Pressable>}
        <View pointerEvents="none" style={{ position: 'absolute', left: 10, bottom: 10 }}>
          {p.bags ? <Pill icon="trash-2" bg={c.forest} color={c.lime}>{p.bags} {p.bags === 1 ? 'bag' : 'bags'}</Pill> : place?.clean ? <Pill icon="check">Clean now</Pill> : <Pill bg={c.clay} color={c.clayDeep} icon="flag">Messy</Pill>}
        </View>
      </View>
      {p.team && <Image source={p.team} accessibilityLabel="The team" style={{ width: '100%', aspectRatio: 2, borderRadius: 18 }} contentFit="cover" contentPosition={{ top: '30%' }} />}
      {event && (
        <Row style={{ backgroundColor: c.paper, borderRadius: 18, padding: 10 }}>
          <Emoji e={event.emoji} size={30} />
          <T v="small" lines={1} style={{ flex: 1, fontFamily: f.bold }}>{event.title}</T>
          <Btn small title="Results" onPress={() => router.push(`/event/${event.id}`)} />
        </Row>
      )}
      {place && !place.clean && (
        <Row style={{ backgroundColor: c.paper, borderRadius: 18, padding: 10 }}>
          {place.going.length > 0 && <Faces list={avatars(place.going)} size={30} />}
          <T v="small" style={{ flex: 1, fontFamily: f.bold }}>{!place.going.length ? 'Be the first to go' : need ? `${need} more needed` : 'Enough people, go!'}</T>
          <Btn small title={`Help, +${place.points}`} onPress={() => router.push(`/place/${place.id}`)} />
        </Row>
      )}
      <Row gap={8}>
        {CHEERS.map((e) => {
          const on = p.mine.includes(e);
          return (
            <Pressable key={e} accessibilityRole="button" accessibilityLabel={`Cheer ${e}, ${p.cheers[e]}`} accessibilityState={{ selected: on }} onPress={() => cheer(p.id, e)} style={({ pressed }) => ({ minHeight: 40, flexDirection: 'row', gap: 6, alignItems: 'center', borderRadius: 999, paddingHorizontal: 12, backgroundColor: on ? c.lime : c.paper, transform: [{ scale: pressed ? 1.08 : 1 }] })}>
              <Emoji e={e} size={20} play={on} />
              <T v="label" style={{ fontFamily: f.bold }}>{p.cheers[e]}</T>
            </Pressable>
          );
        })}
      </Row>
    </Card>
  );
}
