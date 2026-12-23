import { View } from 'react-native';
import { EventList } from '../../../parts';
import { c } from '../../../theme';
import { Screen, T } from '../../../ui';

export default function Events() {
  return (
    <Screen>
      <View>
        <T v="h1">Events</T>
        <T color={c.stone}>Big cleanups with prizes. Come alone or with your group.</T>
      </View>
      <EventList />
    </Screen>
  );
}
