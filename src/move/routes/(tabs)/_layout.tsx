import { router, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { NavBar, NavPlus, NavTab } from '../../../parts';
import { c } from '../../../theme';
import type { IconName } from '../../../ui';

const tabs: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Feed', icon: 'home' }, places: { label: 'Map', icon: 'map' }, groups: { label: 'Groups', icon: 'users' }, events: { label: 'Events', icon: 'calendar' },
};
type BarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

function TabBar({ state, navigateToTab }: BarProps) {
  const items = state.routes.map((r, i) => <NavTab key={r.key} {...tabs[r.name]} active={state.index === i} onPress={() => state.index !== i && navigateToTab(r.key)} />);
  items.splice(2, 0, <NavPlus key="signal" label="Signal a messy place" onPress={() => router.push('/signal')} />);
  return <NavBar>{items}</NavBar>;
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: c.paper } }}>
      {Object.keys(tabs).map((name) => <Tabs.Screen key={name} name={name} />)}
    </Tabs>
  );
}
