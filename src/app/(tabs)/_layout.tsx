import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { NavBar, NavPlus, NavTab } from '../../parts';
import { c } from '../../theme';
import type { IconName } from '../../ui';

const tabs: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Home', icon: 'home' },
  collect: { label: 'Collect', icon: 'package' },
  clean: { label: 'Clean', icon: 'plus' },
  community: { label: 'Squad', icon: 'users' },
  rewards: { label: 'Rewards', icon: 'gift' },
};

type BarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

function TabBar({ state, navigateToTab }: BarProps) {
  return (
    <NavBar>
      {state.routes.map((route, i) => {
        const active = state.index === i;
        const go = () => !active && navigateToTab(route.key);
        return route.name === 'clean'
          ? <NavPlus key={route.key} label="Clean a spot" active={active} onPress={go} />
          : <NavTab key={route.key} {...tabs[route.name]} active={active} onPress={go} />;
      })}
    </NavBar>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: c.paper } }}>
      {Object.keys(tabs).map((name) => <Tabs.Screen key={name} name={name} />)}
    </Tabs>
  );
}
