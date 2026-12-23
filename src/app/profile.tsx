import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { me } from '../data';
import { Logo } from '../logo';
import { useStore } from '../store';
import { c } from '../theme';
import { Card, Divider, Face, fmt, Icon, IconBtn, Row, Screen, T, Tile, type IconName } from '../ui';

export default function Profile() {
  const { points, kg, cleanups, show, address } = useStore();
  const rows: [IconName, string, string, string, string][] = [
    ['home', 'Home address', address.text, c.sage, c.sageDeep],
    ['smartphone', 'Phone', me.phone, c.mist, c.mistDeep],
    ['users', 'Squad', me.group, c.clay, c.clayDeep],
    ['truck', 'Pickup day', 'Thursday 9:00', c.sand, c.sandDeep],
    ['globe', 'Language', 'English', c.lilac, c.lilacDeep],
  ];

  return (
    <Screen bottomPad={40}>
      <Row style={{ justifyContent: 'space-between' }}>
        <IconBtn name="arrow-left" onPress={() => router.back()} />
        <T v="h3">Profile</T>
        <IconBtn name="settings" />
      </Row>

      <View style={{ alignItems: 'center', gap: 4 }}>
        <Face emoji={me.avatar} size={112} bg={c.clay} ring="#fff" play />
        <T v="h1" style={{ marginTop: 8 }}>{me.name}</T>
        <Row gap={4}><Icon name="map-pin" size={13} color={c.stone} /><T v="small" color={c.stone}>{me.hood}, {me.city}</T></Row>
      </View>

      <Row gap={10}>
        {([['Points', fmt(points), 'award'], ['Recycled', `${kg} kg`, 'package'], ['Cleanups', `${cleanups}`, 'check-circle']] as const).map(([l, n, icon]) => (
          <Card key={l} style={{ flex: 1, padding: 14, gap: 8 }}>
            <Icon name={icon} size={18} color={c.leaf} />
            <View>
              <T v="h2">{n}</T>
              <T v="label" color={c.stone}>{l}</T>
            </View>
          </Card>
        ))}
      </Row>

      <Card style={{ paddingVertical: 4 }}>
        {rows.map(([icon, label, value, bg, fg], i) => (
          <View key={label}>
            {i > 0 && <Divider />}
            <Pressable onPress={() => (icon === 'home' ? router.push('/address') : show('Editing comes with the backend', '⏳'))}>
              <Row style={{ paddingVertical: 14 }}>
                <Tile icon={icon} bg={bg} color={fg} size={40} />
                <T v="h3" style={{ flex: 1 }}>{label}</T>
                <T v="small" color={c.stone} lines={1} style={{ maxWidth: '45%', textAlign: 'right' }}>{value}</T>
                <Icon name="chevron-right" size={16} color={c.pebble} />
              </Row>
            </Pressable>
          </View>
        ))}
      </Card>

      <View style={{ alignItems: 'center', gap: 8, marginTop: 8 }}>
        <Logo size={40} />
        <T v="label" color={c.pebble}>Emoji: Noto Animated Emoji by Google, CC BY 4.0</T>
      </View>
    </Screen>
  );
}
