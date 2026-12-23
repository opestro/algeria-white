import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { LatLng } from '../data';
import { addressOf, myPosition } from '../geo';
import { Map } from '../map';
import { useStore } from '../store';
import { c, f, lift } from '../theme';
import { Btn, Icon, IconBtn, Row, T } from '../ui';

export default function AddressPicker() {
  const { address, setAddress, show } = useStore();
  const { top, bottom } = useSafeAreaInsets();
  const [focus, setFocus] = useState<LatLng>(address.at);
  const [center, setCenter] = useState<LatLng>(address.at);
  const [street, setStreet] = useState('');
  const [detail, setDetail] = useState('');
  const [busy, setBusy] = useState(false);
  const req = useRef(0);

  const locate = async () => {
    setBusy(true);
    const p = await myPosition();
    setBusy(false);
    if (p) setFocus(p);
    else show('Location is off. Move the map to your building', '📍');
  };

  // pick the user's position automatically when the screen opens
  useEffect(() => {
    myPosition().then((p) => p && setFocus(p));
  }, []);

  // turn the pin's position into a street address; ignore answers that arrive late
  useEffect(() => {
    const id = ++req.current;
    addressOf(center).then((a) => id === req.current && setStreet(a || `${center.lat.toFixed(5)}, ${center.lng.toFixed(5)}`));
  }, [center]);

  const save = () => {
    setAddress({ text: [detail.trim(), street].filter(Boolean).join(', '), at: center });
    show('Pickup address saved', '🏠');
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.mist }}>
      <Map focus={focus} zoom={17} onMove={(p) => { setStreet(''); setCenter(p); }} />

      {/* fixed centre pin: the map moves under it */}
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
        <View style={{ alignItems: 'center', marginBottom: 58 }}>
          <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: c.forest, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff', ...lift }}>
            <Icon name="home" size={22} color={c.lime} />
          </View>
          <View style={{ width: 3, height: 14, backgroundColor: c.forest }} />
          <View style={{ width: 10, height: 4, borderRadius: 5, backgroundColor: 'rgba(14,59,46,0.3)' }} />
        </View>
      </View>

      <Row style={{ position: 'absolute', top: top + 10, left: 16, right: 16, zIndex: 1000 }}>
        <IconBtn name="x" onPress={() => router.back()} />
        <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 999, height: 46, justifyContent: 'center', paddingHorizontal: 18, ...lift }}>
          <T v="h3">Set your pickup address</T>
        </View>
      </Row>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center', zIndex: 1000 }}>
        <View style={{ width: '100%', maxWidth: 520, backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, paddingBottom: bottom + 16, gap: 14, ...lift }}>
          <T v="small" color={c.stone}>Move the map until the pin sits on your building.</T>
          <Row gap={10}>
            <Icon name="map-pin" size={18} color={c.leaf} />
            {street ? <T v="h3" style={{ flex: 1 }} lines={2}>{street}</T> : <Row gap={8} style={{ flex: 1 }}><ActivityIndicator color={c.leaf} /><T color={c.stone}>Finding address…</T></Row>}
          </Row>
          <Row gap={10} style={{ backgroundColor: c.paper, borderRadius: 16, paddingHorizontal: 16, height: 52 }}>
            <Icon name="home" size={18} color={c.stone} />
            <TextInput
              value={detail}
              onChangeText={setDetail}
              placeholder="Building, floor, apartment"
              placeholderTextColor={c.stone}
              style={{ flex: 1, height: '100%', fontFamily: f.semi, fontSize: 16, color: c.ink }}
            />
          </Row>
          <Row gap={10}>
            <Btn kind="outline" title={busy ? 'Locating…' : 'My location'} icon="navigation" onPress={locate} disabled={busy} style={{ flex: 1 }} />
            <Btn title="Save" icon="check" onPress={save} disabled={!street} style={{ flex: 1 }} />
          </Row>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
