import { c } from './theme';

export const POINTS_PER_KG = 10;
export const POINTS_PER_DA = 10; // 10 pts = 1 DA of Flexy

export const me = {
  name: 'Amine',
  avatar: '🦊',
  hood: 'Bab Ezzouar',
  city: 'Alger',
  address: 'Cité 1000 Logements, Bât 12, Bab Ezzouar',
  phone: '0555 12 34 56',
  group: 'Bab Ezzouar Green Squad',
};

export type MaterialId = 'plastic' | 'glass' | 'paper' | 'metal';
export const materials: { id: MaterialId; name: string; emoji: string; color: string; soft: string }[] = [
  { id: 'plastic', name: 'Plastic', emoji: '🧴', color: c.sandDeep, soft: c.sand },
  { id: 'glass', name: 'Glass', emoji: '🍾', color: c.mistDeep, soft: c.mist },
  { id: 'paper', name: 'Paper', emoji: '📦', color: c.clayDeep, soft: c.clay },
  { id: 'metal', name: 'Metal', emoji: '🥫', color: c.stone, soft: '#ECEBE5' },
];

export const week = [
  { d: 'Sat', n: 20 }, { d: 'Sun', n: 21 }, { d: 'Mon', n: 22 }, { d: 'Tue', n: 23 },
  { d: 'Wed', n: 24 }, { d: 'Thu', n: 25, pickup: true }, { d: 'Fri', n: 26 },
];

export const pastPickups = [
  { date: 'Thu 18 Dec', kg: 6.5, pts: 65, emoji: ['🧴', '🍾'] },
  { date: 'Thu 11 Dec', kg: 4.0, pts: 40, emoji: ['🧴', '📦'] },
  { date: 'Thu 4 Dec', kg: 8.2, pts: 82, emoji: ['🧴', '🍾', '🥫'] },
];

export type LatLng = { lat: number; lng: number };
export const home: LatLng = { lat: 36.7215, lng: 3.183 }; // Cité 1000 Logements, Bab Ezzouar

export type Spot = {
  id: string; title: string; place: string; emoji: string; bounty: number; lat: number; lng: number;
  photo: number; size: 'Small' | 'Medium' | 'Big'; area: number; items: [string, string][];
  reports: number; reporters: string[]; crew: number; mins: number;
};
// photos: AI-generated stand-ins for user reports (coconut gateway), replace with real uploads
export const spots: Spot[] = [
  { id: 's1', title: 'Bus stop corner', place: 'Rue des Frères Bouadou', emoji: '🚮', bounty: 120, lat: 36.7228, lng: 3.1802, photo: require('../assets/spots/s1.jpg'), size: 'Small', area: 2, items: [['🧴', 'Plastic bottles'], ['🥤', 'Cups'], ['🍟', 'Snack bags']], reports: 3, reporters: ['🦉', '🐻', '🐸'], crew: 1, mins: 15 },
  { id: 's2', title: 'Park entrance', place: 'Jardin de Bab Ezzouar', emoji: '🧃', bounty: 250, lat: 36.7195, lng: 3.1858, photo: require('../assets/spots/s2.jpg'), size: 'Medium', area: 15, items: [['🧃', 'Juice cartons'], ['🛍️', 'Plastic bags'], ['🥫', 'Cans']], reports: 7, reporters: ['🦁', '🐼', '🦉'], crew: 2, mins: 40 },
  { id: 's3', title: 'Empty lot', place: 'Behind Cité 5 Juillet', emoji: '🛞', bounty: 500, lat: 36.7172, lng: 3.1795, photo: require('../assets/spots/s3.jpg'), size: 'Big', area: 60, items: [['🛞', 'Old tyres'], ['🪑', 'Broken furniture'], ['🛍️', 'Plastic bags'], ['🧴', 'Bottles']], reports: 12, reporters: ['🐻', '🦁', '🐸'], crew: 6, mins: 120 },
  { id: 's4', title: 'Beach stairs', place: 'Plage de Bordj El Kiffan', emoji: '🍾', bounty: 180, lat: 36.7488, lng: 3.1905, photo: require('../assets/spots/s4.jpg'), size: 'Small', area: 8, items: [['🍾', 'Glass bottles'], ['🧴', 'Plastic bottles'], ['🩴', 'Flip-flops']], reports: 4, reporters: ['🐼', '🦉'], crew: 2, mins: 30 },
  { id: 's5', title: 'Market street', place: 'Marché de Bab Ezzouar', emoji: '📦', bounty: 200, lat: 36.724, lng: 3.187, photo: require('../assets/spots/s5.jpg'), size: 'Medium', area: 10, items: [['📦', 'Cardboard'], ['🍅', 'Food crates'], ['🛍️', 'Plastic bags']], reports: 5, reporters: ['🦁', '🐻'], crew: 2, mins: 30 },
  { id: 's6', title: 'Roadside slope', place: "Route de l'USTHB", emoji: '🛍️', bounty: 300, lat: 36.7135, lng: 3.1825, photo: require('../assets/spots/s6.jpg'), size: 'Medium', area: 20, items: [['🗑️', 'Trash bags'], ['🍾', 'Broken glass'], ['🧴', 'Containers']], reports: 4, reporters: ['🐸', '🐼'], crew: 3, mins: 60 },
];

export type Post = {
  id: string; user: string; avatar: string; place: string; ago: string; text: string;
  before: string[]; after: string[]; kg: number; reactions: Record<string, number>;
};
export const posts: Post[] = [
  { id: 'p1', user: 'Yasmine', avatar: '🦉', place: 'Hydra', ago: '2h', text: 'Our stairs are shining again. 3 bags in 40 minutes!', before: ['🧃', '🍾', '🛍️'], after: ['🌿', '✨', '🌼'], kg: 7.5, reactions: { '💚': 24, '👏': 12, '🔥': 8 } },
  { id: 'p2', user: 'Green Squad', avatar: '🌲', place: 'Bab Ezzouar', ago: '5h', text: 'Saturday squad cleanup done. Thank you everyone who showed up!', before: ['🛞', '🧃', '🍾'], after: ['🌲', '😎', '🌲'], kg: 32, reactions: { '💚': 88, '👏': 41, '🔥': 30 } },
  { id: 'p3', user: 'Karim', avatar: '🦁', place: 'Kouba', ago: '1d', text: 'Plogging 5 km and 2 bags of bottles on the way', before: ['🧴', '🧴', '🍾'], after: ['💪', '✨', '🌿'], kg: 3.2, reactions: { '💚': 15, '👏': 6, '🔥': 19 } },
];

export const groups = [
  { id: 'g1', name: 'Bab Ezzouar Green Squad', members: 42, faces: ['🦊', '🦉', '🦁', '🐼', '🐻'], kg: 820, color: c.sage, joined: true },
  { id: 'g2', name: 'Hydra Clean Moms', members: 18, faces: ['🦉', '🐸', '🐢'], kg: 410, color: c.clay },
  { id: 'g3', name: 'USTHB Students', members: 120, faces: ['🤓', '🎓', '🐙', '🦁'], kg: 1540, color: c.mist },
  { id: 'g4', name: 'Sablettes Runners', members: 27, faces: ['🤠', '🐻', '🐢'], kg: 260, color: c.sand },
];

export type Event = {
  id: string; title: string; org: string; emoji: string; date: string; place: string;
  prize: string; prizes: [string, string][]; raised: number; goal: number; joined: number; colors: [string, string];
  done?: { before: number; after: number; bags: number; winner: string };
};
export const events: Event[] = [
  { id: 'e1', title: 'Clean Sablettes Beach', org: 'Association Nada Verte', emoji: '🌊', date: 'Sat 26 Dec · 9:00', place: 'Plage Sablettes, Alger', prize: '50,000 DA', prizes: [['🥇', 'Best group · 25,000 DA'], ['🥈', '2nd group · 15,000 DA'], ['🥉', 'Top individual · 10,000 DA Flexy']], raised: 32000, goal: 80000, joined: 214, colors: ['#2A6478', '#17864F'] },
  { id: 'e2', title: 'Forest Day Baïnem', org: 'Green Kids DZ', emoji: '🌲', date: 'Sat 2 Jan · 8:30', place: 'Forêt de Baïnem', prize: '30,000 DA', prizes: [['🥇', 'Best group · 20,000 DA'], ['🎁', 'Kits for the top 20 cleaners']], raised: 12500, goal: 40000, joined: 96, colors: ['#17864F', '#0E3B2E'] },
  { id: 'e3', title: 'Market Street Sweep', org: 'Karim announced it', emoji: '🛒', date: 'Sun 3 Jan · 7:00', place: 'Marché Bab Ezzouar', prize: 'Community pot', prizes: [['💚', 'All donations split between cleaners']], raised: 4200, goal: 10000, joined: 23, colors: ['#9C4F2C', '#7A5E0C'] },
  // photos in assets/events are AI-generated stand-ins
  { id: 'e0', title: 'Bouchaoui Forest Day', org: 'Green Kids DZ', emoji: '🌲', date: 'Sat 19 Dec · 9:00', place: 'Forêt de Bouchaoui', prize: '30,000 DA', prizes: [['🥇', 'USTHB Students · 20,000 DA'], ['🎁', 'Kits for the top 20 cleaners']], raised: 40000, goal: 40000, joined: 148, colors: ['#17864F', '#0E3B2E'], done: { before: require('../assets/events/forest-before.jpg'), after: require('../assets/events/forest-after.jpg'), bags: 212, winner: 'USTHB Students' } },
];

export const rewards = [
  { id: 'r1', name: 'Reusable bag', emoji: '🛍️', pts: 300, color: c.sage },
  { id: 'r2', name: 'Café coupon', emoji: '☕', pts: 500, color: c.clay },
  { id: 'r3', name: 'Plant a tree', emoji: '🌱', pts: 800, color: c.sand },
  { id: 'r4', name: 'Cinema ticket', emoji: '🎯', pts: 1500, color: c.lilac },
];

export const flexyOptions = [100, 200, 500];

export const leaders = [
  { name: 'Yasmine', avatar: '🦉', pts: 4820 },
  { name: 'Karim', avatar: '🦁', pts: 4310 },
  { name: 'Nour', avatar: '🐼', pts: 3990 },
  { name: 'Amine', avatar: '🦊', pts: 1240, me: true },
  { name: 'Sofiane', avatar: '🐻', pts: 1180 },
  { name: 'Lydia', avatar: '🐸', pts: 960 },
];

export const badges = [
  { emoji: '🥇', name: 'First pickup' },
  { emoji: '🧹', name: 'Spot hero' },
  { emoji: '🔥', name: '4-week streak' },
  { emoji: '🌊', name: 'Beach saver' },
  { emoji: '💎', name: '100 kg club', locked: true },
];
