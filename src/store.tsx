import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Emoji } from './emoji';
import { home, me, posts as seedPosts, type LatLng, type MaterialId, type Post } from './data';
import { c, f, shadow } from './theme';

// ponytail: in-memory mock state, swap for API calls when the backend exists
function useNadhifState() {
  const [points, setPoints] = useState(1240);
  const [kg, setKg] = useState(38.5);
  const [cleanups, setCleanups] = useState(7);
  const [signal, setSignal] = useState<Record<MaterialId, number> | null>(null);
  const [feed, setFeed] = useState<Post[]>(seedPosts);
  const [joined, setJoined] = useState<string[]>(['g1']);
  const [address, setAddress] = useState({ text: me.address, at: home as LatLng });
  const [toast, setToast] = useState<{ icon: string; msg: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = (msg: string, icon = '🎉') => {
    clearTimeout(timer.current);
    setToast({ icon, msg });
    timer.current = setTimeout(() => setToast(null), 2600);
  };

  return {
    points, kg, cleanups, signal, feed, joined, toast, show, address, setAddress,
    sendSignal: (bags: Record<MaterialId, number>) => setSignal(bags),
    cancelSignal: () => setSignal(null),
    earn: (pts: number, addKg = 0) => {
      setPoints((p) => p + pts);
      setKg((k) => +(k + addKg).toFixed(1));
    },
    finishCleanup: (post: Post, pts: number) => {
      setCleanups((n) => n + 1);
      setPoints((p) => p + pts);
      setKg((k) => +(k + post.kg).toFixed(1));
      setFeed((fd) => [post, ...fd]);
    },
    spend: (pts: number) => {
      if (pts > points) return false;
      setPoints((p) => p - pts);
      return true;
    },
    toggleJoin: (id: string) => setJoined((j) => (j.includes(id) ? j.filter((x) => x !== id) : [...j, id])),
    react: (postId: string, emoji: string) =>
      setFeed((fd) => fd.map((p) => (p.id === postId ? { ...p, reactions: { ...p.reactions, [emoji]: (p.reactions[emoji] ?? 0) + 1 } } : p))),
  };
}

const Ctx = createContext<ReturnType<typeof useNadhifState> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const s = useNadhifState();
  return (
    <Ctx.Provider value={s}>
      {children}
      {s.toast && (
        <View pointerEvents="none" style={{ position: 'absolute', top: 60, left: 0, right: 0, alignItems: 'center' }}>
          <View style={{ backgroundColor: c.forest, paddingLeft: 10, paddingRight: 18, paddingVertical: 8, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 8, maxWidth: '92%', ...shadow }}>
            <Emoji e={s.toast.icon} size={32} play />
            <Text style={{ color: '#fff', fontFamily: f.bold, fontSize: 15, flexShrink: 1 }}>{s.toast.msg}</Text>
          </View>
        </View>
      )}
    </Ctx.Provider>
  );
}

export const useStore = () => useContext(Ctx)!;
