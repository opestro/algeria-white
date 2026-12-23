import { createContext, useContext, useState, type ReactNode } from 'react';
import { useStore } from '../store';
import { groups, ME, POINTS_PER_BAG, seedPlaces, seedPosts, type Photo, type Place } from './data';

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
export const pointsFor = (place: Place, bags: number) => place.points + bags * POINTS_PER_BAG;

// ponytail: in-memory mock state on top of the shared store (points, joined groups, toast)
function useMoveState() {
  const { earn, joined } = useStore();
  const [posts, setPosts] = useState(seedPosts);
  const [places, setPlaces] = useState(seedPlaces);
  const [groupBags, setGroupBags] = useState<Record<string, number>>(() => Object.fromEntries(groups.map((g) => [g.id, g.bags])));
  const [streak, setStreak] = useState({ weeks: 3, thisWeek: false });
  const [mine, setMine] = useState({ bags: 38, cleanups: 12 });
  const myGroup = groups.find((g) => g.id === joined[0]);

  return {
    posts, places, streak, mine, myGroup,
    ranking: groups.map((g) => ({ ...g, bags: groupBags[g.id] })).sort((a, b) => b.bags - a.bags),
    cheer: (id: string, e: string) => setPosts((ps) => ps.map((p) => {
      if (p.id !== id) return p;
      return { ...p, mine: toggle(p.mine, e), cheers: { ...p.cheers, [e]: p.cheers[e] + (p.mine.includes(e) ? -1 : 1) } };
    })),
    toggleGoing: (id: string) => setPlaces((ps) => ps.map((p) => (p.id === id ? { ...p, going: toggle(p.going, ME) } : p))),
    signal: (p: Omit<Place, 'id' | 'by' | 'ago' | 'going'>) => {
      const id = `u${Date.now()}`;
      setPlaces((ps) => [{ ...p, id, by: ME, ago: 'just now', going: [] }, ...ps]);
      setPosts((ps) => [{ id: `post-${id}`, by: ME, where: p.where, ago: 'just now', text: p.note || 'Can someone help with this one?', photo: p.photo, placeId: id, cheers: { '👏': 0, '💚': 0, '🔥': 0 }, mine: [] }, ...ps]);
      return id;
    },
    finish: (place: Place, after: Photo, bags: number, text: string) => {
      const pts = pointsFor(place, bags);
      earn(pts);
      setMine((m) => ({ bags: m.bags + bags, cleanups: m.cleanups + 1 }));
      setStreak((s) => (s.thisWeek ? s : { weeks: s.weeks + 1, thisWeek: true }));
      if (myGroup) setGroupBags((b) => ({ ...b, [myGroup.id]: b[myGroup.id] + bags }));
      setPlaces((ps) => ps.map((p) => (p.id === place.id ? { ...p, clean: true, after } : p)));
      setPosts((ps) => [{ id: `done${Date.now()}`, by: ME, groupId: myGroup?.id, where: place.where, ago: 'just now', text: text || "Clean now. Who's next?", photo: place.photo, after, bags, cheers: { '👏': 0, '💚': 0, '🔥': 0 }, mine: [] }, ...ps]);
      return pts;
    },
  };
}

const Ctx = createContext<ReturnType<typeof useMoveState> | null>(null);
export const useMove = () => useContext(Ctx)!;
export const MoveProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useMoveState()}>{children}</Ctx.Provider>;
