import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, TextInput, View } from 'react-native';
import type { LatLng } from '../../data';
import { addressOf, myPosition } from '../../geo';
import { Map } from '../../map';
import { Slot } from '../../parts';
import { useStore } from '../../store';
import { c, f, lift } from '../../theme';
import { Btn, Card, Emoji, Emojis, Icon, IconBtn, Row, Screen, T } from '../../ui';
import { SIZES, TRASH, type Photo } from '../data';
import { usePhoto } from '../parts';
import { useMove } from '../store';

export default function Signal() {
  const { show, address } = useStore();
  const { signal } = useMove();
  const [photo, setPhoto] = useState<Photo>();
  const [focus, setFocus] = useState<LatLng>(address.at);
  const [center, setCenter] = useState<LatLng>(address.at);
  const [street, setStreet] = useState('');
  const [trash, setTrash] = useState<string[]>([]);
  const [size, setSize] = useState(1);
  const [note, setNote] = useState('');
  const req = useRef(0);
  const getPhoto = usePhoto(setPhoto);

  // the pin starts where the person is standing
  useEffect(() => { myPosition().then((p) => p && setFocus(p)); }, []);
  useEffect(() => {
    const id = ++req.current;
    addressOf(center).then((a) => id === req.current && setStreet(a || `${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}`));
  }, [center]);

  const { area, crew, mins, points } = SIZES[size];
  const missing = !photo ? 'Add a photo first' : !trash.length ? 'Choose what is there' : !street ? 'Finding the address…' : null;
  const send = () => {
    if (!photo) return;
    const items = TRASH.filter(([, label]) => trash.includes(label));
    // a street makes a good title; a bare town or coordinates do not
    const vague = !street.includes(',') || /^-?\d+\.\d{4}/.test(street);
    const id = signal({ ...center, title: vague ? `${items[0][1]} to clear` : street.split(',')[0], where: street, photo, emoji: items[0][0], items, area, crew, mins, points, note: note.trim() || undefined });
    show('Signalled. Your neighbours can see it', '📣');
    router.dismissTo('/');
    router.push(`/place/${id}`);
  };

  return (
    <Screen footer={<Btn icon={missing ? undefined : 'send'} title={missing ?? 'Signal this place'} disabled={!!missing} onPress={send} />}>
      <Row>
        <IconBtn name="x" label="Close" onPress={() => router.back()} />
        <View style={{ flex: 1 }}><T v="h2">Signal a messy place</T><T v="small" color={c.stone}>A neighbour or a group will clean it.</T></View>
      </Row>

      <Card style={{ gap: 12 }}>
        <Row><Slot label="Mess" taken={!!photo} height={photo ? 240 : 150} onPress={() => getPhoto('camera')}>{photo && <Image source={photo} style={{ width: '100%', height: '100%' }} contentFit="cover" />}</Slot></Row>
        <Btn small kind="outline" icon="image" title={photo ? 'Choose another photo' : 'Choose from my photos'} onPress={() => getPhoto('library')} />
      </Card>

      <Card style={{ gap: 14 }}>
        <T v="h3">What is there?</T>
        <Row gap={8} style={{ flexWrap: 'wrap' }}>
          {TRASH.map(([e, label]) => {
            const on = trash.includes(label);
            return (
              <Pressable key={label} accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{ checked: on }} onPress={() => setTrash((t) => (on ? t.filter((x) => x !== label) : [...t, label]))} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 10, paddingRight: 14, borderRadius: 999, backgroundColor: on ? c.forest : c.paper }}>
                <Emoji e={e} size={22} /><T v="label" color={on ? '#fff' : c.ink} style={{ fontFamily: f.bold, fontSize: 13 }}>{label}</T>
              </Pressable>
            );
          })}
        </Row>
      </Card>

      <Card style={{ gap: 14 }}>
        <Row style={{ justifyContent: 'space-between' }}><T v="h3">Who can clean it?</T><T v="label" color={c.leaf} style={{ fontFamily: f.bold, fontSize: 13 }}>They get +{points}</T></Row>
        <Row gap={8} style={{ alignItems: 'stretch' }}>
          {SIZES.map((x, i) => (
            <Pressable key={x.label} accessibilityRole="radio" accessibilityLabel={`${x.label}, ${x.hint}`} accessibilityState={{ checked: i === size }} onPress={() => setSize(i)} style={{ flex: 1, padding: 10, gap: 8, borderRadius: 18, backgroundColor: i === size ? c.sage : c.paper, borderWidth: 2, borderColor: i === size ? c.leaf : c.paper }}>
              <Emojis list={x.emoji} size={22} />
              <View><T v="label" style={{ fontFamily: f.bold, fontSize: 13 }}>{x.label}</T><T v="label" color={c.stone} style={{ fontFamily: f.body }}>{x.hint}</T></View>
            </Pressable>
          ))}
        </Row>
      </Card>

      <Card style={{ gap: 14 }}>
        <T v="h3">Where is it?</T>
        <View style={{ height: 200, borderRadius: 18, overflow: 'hidden', backgroundColor: c.mist }}>
          <Map focus={focus} zoom={17} onMove={(p) => { setStreet(''); setCenter(p); }} />
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <View style={{ alignItems: 'center', marginBottom: 56 }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.forest, borderWidth: 3, borderColor: '#fff', alignItems: 'center', justifyContent: 'center', ...lift }}><Icon name="flag" size={18} color={c.lime} /></View>
              <View style={{ width: 3, height: 12, backgroundColor: c.forest }} />
            </View>
          </View>
        </View>
        <Row gap={10}>
          <Icon name="map-pin" size={18} color={c.leaf} />
          {street ? <T v="h3" lines={2} style={{ flex: 1 }}>{street}</T> : <Row gap={8}><ActivityIndicator color={c.leaf} /><T color={c.stone}>Finding the address…</T></Row>}
        </Row>
      </Card>

      <Card>
        <TextInput value={note} onChangeText={setNote} multiline maxLength={160} accessibilityLabel="Note for the cleaners" placeholder="Anything to know? Broken glass, best time to come…" placeholderTextColor={c.stone} style={{ minHeight: 60, fontFamily: f.body, fontSize: 16, color: c.ink, textAlignVertical: 'top' }} />
      </Card>
    </Screen>
  );
}
