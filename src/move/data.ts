import { events, groups as baseGroups, me, spots } from '../data';

export type Photo = number | { uri: string };
export const ME = 'amine';
export const people: Record<string, { name: string; avatar: string }> = {
  amine: { name: me.name, avatar: me.avatar },
  yasmine: { name: 'Yasmine', avatar: '🦉' },
  karim: { name: 'Karim', avatar: '🦁' },
  nour: { name: 'Nour', avatar: '🐼' },
  lydia: { name: 'Lydia', avatar: '🐸' },
  rachid: { name: 'Ammi Rachid', avatar: '🐻' },
  kids: { name: 'Green Kids DZ', avatar: '🌲' },
};

export const POINTS_PER_BAG = 10;

export type Place = {
  id: string; title: string; where: string; lat: number; lng: number; photo: Photo; after?: Photo; emoji: string;
  area: number; crew: number; mins: number; items: [string, string][]; points: number;
  by: string; ago: string; note?: string; going: string[]; clean?: boolean;
};

export const SIZES = [
  { label: 'Just one', hint: '1 or 2 bags', emoji: ['🧹'], area: 3, crew: 1, mins: 15, points: 100 },
  { label: 'Friends', hint: 'Around 5', emoji: ['🧹', '🧹'], area: 15, crew: 3, mins: 45, points: 250 },
  { label: 'A group', hint: '10 or more', emoji: ['🧹', '🧹', '🧹'], area: 60, crew: 8, mins: 120, points: 500 },
];

export const TRASH: [string, string][] = [
  ['🧴', 'Plastic'], ['🍾', 'Glass'], ['🥫', 'Cans'], ['📦', 'Cardboard'], ['🛞', 'Tyres'], ['🪑', 'Furniture'], ['🧱', 'Rubble'], ['🗑️', 'Household bags'],
];

const extra: Record<string, Pick<Place, 'by' | 'ago' | 'going' | 'note'> & Partial<Place>> = {
  s1: { by: 'lydia', ago: '20 min ago', going: [], note: 'The bin has been overflowing since Sunday.' },
  s2: { by: 'nour', ago: '3 h ago', going: ['nour'], note: 'Kids come here after school.' },
  s3: { by: 'rachid', ago: 'yesterday', going: ['karim', 'rachid', 'yasmine'], note: 'Bring gloves, there are tyres to move.' },
  s4: { by: 'yasmine', ago: '3 days ago', going: ['nour', 'yasmine'], note: 'Broken glass on the steps.', clean: true, after: require('../../assets/move/s4a.jpg') },
  s5: { by: 'karim', ago: '2 days ago', going: [], note: 'Market closes at 14:00, go after that.' },
  s6: { by: 'lydia', ago: '2 days ago', going: ['lydia'], note: 'It keeps rolling down to the road.' },
};
export const seedPlaces: Place[] = spots.map((s) => ({
  id: s.id, title: s.title, where: s.place, lat: s.lat, lng: s.lng, photo: s.photo, emoji: s.emoji, area: s.area, crew: s.crew, mins: s.mins, items: s.items, points: s.bounty, ...extra[s.id],
}));

export const CHEERS = ['👏', '💚', '🔥'];
export type Post = {
  id: string; by: string; groupId?: string; where: string; ago: string; text: string; photo: Photo; after?: Photo;
  team?: Photo; bags?: number; placeId?: string; eventId?: string; cheers: Record<string, number>; mine: string[];
};

// photos in assets/move are AI-generated stand-ins, the people are fictional; replace with real uploads.
const forest = events.find((e) => e.id === 'e0')!.done!;
export const seedPosts: Post[] = [
  { id: 'p1', by: 'yasmine', groupId: 'g4', where: 'Les Sablettes', ago: '2 h ago', text: 'Eleven bags before breakfast. The fishermen brought us coffee!', photo: require('../../assets/move/sea-before.jpg'), after: require('../../assets/move/sea-after.jpg'), team: require('../../assets/move/p1.jpg'), bags: 11, cheers: { '👏': 64, '💚': 88, '🔥': 41 }, mine: [] },
  { id: 'p2', by: 'rachid', where: 'Behind Cité 5 Juillet', ago: 'yesterday', text: 'My grandsons want to play football here. It needs six of us, one morning.', photo: seedPlaces[2].photo, placeId: 's3', cheers: { '👏': 12, '💚': 51, '🔥': 9 }, mine: [] },
  { id: 'p3', by: 'nour', groupId: 'g2', where: 'Plage de Bordj El Kiffan', ago: 'yesterday', text: 'Forty minutes, three of us. You can go down barefoot again.', photo: seedPlaces[3].photo, after: seedPlaces[3].after, bags: 5, cheers: { '👏': 97, '💚': 120, '🔥': 35 }, mine: [] },
  { id: 'p0', by: 'kids', eventId: 'e0', where: 'Forêt de Bouchaoui', ago: '2 days ago', text: 'Event finished! 148 of you came. The forest can breathe again.', photo: forest.before, after: forest.after, bags: forest.bags, cheers: { '👏': 203, '💚': 341, '🔥': 96 }, mine: [] },
  { id: 'p4', by: 'karim', groupId: 'g1', where: 'Bab Ezzouar pitch', ago: '3 days ago', text: 'The pitch is ours again. Match on Friday, losers carry the bags.', photo: require('../../assets/move/pitch-before.jpg'), after: require('../../assets/move/pitch-after.jpg'), team: require('../../assets/move/p3.jpg'), bags: 14, cheers: { '👏': 58, '💚': 44, '🔥': 74 }, mine: [] },
];

const more: Record<string, { about: string; meet: string; bags: number }> = {
  g1: { about: 'We clean the pitch, then we play on it.', meet: 'Friday 16:00, the football pitch', bags: 41 },
  g2: { about: 'Kids welcome. Someone always brings cake.', meet: 'Saturday 10:00, Hydra garden', bags: 38 },
  g3: { about: 'Between two lectures, one bag each.', meet: 'Tuesday 13:00, the main gate', bags: 46 },
  g4: { about: 'Out early, full bags, coffee after.', meet: 'Saturday 7:00, by the big wheel', bags: 22 },
};
export const groups = baseGroups.map((g) => ({ ...g, ...more[g.id] }));
