import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { me, spots, type LatLng, type Spot } from '../../data';
import { distanceKm } from '../../geo';
import { Map } from '../../map';
import { km, Slot, SpotFacts } from '../../parts';
import { useStore } from '../../store';
import { c, f, shadow } from '../../theme';
import { Btn, Card, Divider, Emoji, Emojis, Faces, Icon, IconBtn, Pill, Row, Screen, T, Tile } from '../../ui';

type Target = Pick<Spot, 'id' | 'title' | 'place' | 'emoji' | 'bounty'> & { photo?: number };

const AFTER = ['🌿', '✨', '🌼'];
function useRun() {
  const [sec, setSec] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  return { sec, on, setOn, reset: () => setSec(0), km: +(sec * 0.0029).toFixed(2) };
}

export default function Clean() {
  const { finishCleanup, earn, show, address, toggleJoin, joined } = useStore();
  const [focus, setFocus] = useState<LatLng>(address.at);
  const [picked, setPicked] = useState<Spot>();
  const [target, setTarget] = useState<Target>();
  const [before, setBefore] = useState(false);
  const [after, setAfter] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const [bags, setBags] = useState(0);
  const run = useRun();

  const open = spots.filter((s) => !done.includes(s.id)).map((s) => ({ ...s, dist: distanceKm(address.at, s) })).sort((a, b) => a.dist - b.dist);
  const pick = (id: string) => {
    const s = spots.find((x) => x.id === id)!;
    setPicked(s); setTarget(undefined); setFocus({ lat: s.lat, lng: s.lng });
  };
  const start = (t: Target) => { setTarget(t); setBefore(false); setAfter(false); };

  const submit = () => {
    if (!target) return;
    finishCleanup({ id: String(Date.now()), user: me.name, avatar: me.avatar, place: target.place, ago: 'now', text: `Cleaned "${target.title}" today. Who's next?`, before: [target.emoji, '🛍️', '🧴'], after: AFTER, kg: 2, reactions: { '💚': 0, '👏': 0, '🔥': 0 } }, target.bounty);
    show(`+${target.bounty} points. Your cleanup is on the feed`, '🥳');
    setDone((d) => [...d, target.id]); setTarget(undefined); setPicked(undefined);
  };

  const stopRun = () => {
    const pts = Math.round(run.km * 20 + bags * 30);
    run.setOn(false);
    earn(pts, bags * 0.8);
    show(`${run.km} km and ${bags} bags: +${pts} points`, '🏁');
    run.reset(); setBags(0);
  };

  const mm = String(Math.floor(run.sec / 60)).padStart(2, '0');
  const ss = String(run.sec % 60).padStart(2, '0');

  return (
    <Screen>
      <View>
        <T v="h1">Clean a spot</T>
        <T color={c.stone}>{open.length} spots reported by neighbours near you.</T>
      </View>

      <View style={{ height: 340, borderRadius: 24, overflow: 'hidden', backgroundColor: c.mist, ...shadow }}>
        <Map focus={focus} zoom={15} me={address.at} pins={open.map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, emoji: s.emoji, label: `+${s.bounty}` }))} selected={picked?.id} onPick={pick} />
        <View style={{ position: 'absolute', right: 12, top: 12, zIndex: 1000 }}>
          <IconBtn name="crosshair" onPress={() => setFocus({ ...address.at })} />
        </View>
      </View>

      {target ? (
        <Card style={{ gap: 16 }}>
          <Row>
            <Tile emoji={target.emoji} bg={c.clay} size={48} />
            <View style={{ flex: 1 }}>
              <T v="h3">{target.title}</T>
              <T v="small" color={c.stone}>{target.place}</T>
            </View>
            <Pill>+{target.bounty}</Pill>
          </Row>
          <Row gap={10}>
            <Slot label="Before" taken={before} onPress={() => setBefore(true)}>
              {target.photo ? <Image source={target.photo} style={{ width: '100%', height: '100%' }} contentFit="cover" /> : <Emojis list={[target.emoji, '🛍️', '🧴']} size={28} />}
            </Slot>
            <Slot label="After" taken={after} onPress={() => before && setAfter(true)} bg={c.sage}>
              <Emojis list={AFTER} size={28} play />
            </Slot>
          </Row>
          <Btn
            title={before && after ? 'Send proof' : before ? 'Clean it, then snap after' : 'Snap the mess first'}
            icon={before && after ? 'send' : 'camera'}
            disabled={!(before && after)}
            onPress={submit}
          />
          <Btn kind="outline" small title="Cancel" onPress={() => setTarget(undefined)} />
        </Card>
      ) : picked ? (
        <SpotCard
          s={picked}
          dist={distanceKm(address.at, picked)}
          onClose={() => setPicked(undefined)}
          onClean={() => start(picked)}
          onSquad={() => { if (!joined.includes('g1')) toggleJoin('g1'); show(`Squad alert sent for ${picked.title}`, '📣'); }}
        />
      ) : (
        <>
          <Card style={{ paddingVertical: 6 }}>
            {open.map((s, i) => (
              <View key={s.id}>
                {i > 0 && <Divider />}
                <Pressable onPress={() => pick(s.id)} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
                  <Row style={{ paddingVertical: 12 }}>
                    <Image source={s.photo} style={{ width: 64, height: 64, borderRadius: 14 }} contentFit="cover" />
                    <View style={{ flex: 1, gap: 3 }}>
                      <T v="h3" lines={1}>{s.title}</T>
                      <T v="small" color={c.stone} lines={1}>{s.size} · ~{s.area} m² · {km(s.dist)}</T>
                      <Row gap={4}>{s.items.slice(0, 4).map(([e]) => <Emoji key={e} e={e} size={16} />)}</Row>
                    </View>
                    <Pill>+{s.bounty}</Pill>
                  </Row>
                </Pressable>
              </View>
            ))}
          </Card>
          <Btn kind="outline" title="Report a new spot" icon="plus" onPress={() => start({ id: 'new', title: 'New spot', place: `${me.hood} (your location)`, emoji: '🚩', bounty: 100 })} />
        </>
      )}

      <View style={{ backgroundColor: run.on ? c.forest : c.card, borderRadius: 24, padding: 18, gap: 16, ...shadow }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Row gap={10}>
            <Tile emoji={run.on ? '🔥' : '⚡'} bg={run.on ? 'rgba(255,255,255,0.1)' : c.sand} size={44} play={run.on} />
            <View>
              <T v="label" color={run.on ? 'rgba(255,255,255,0.6)' : c.stone}>Clean & Run</T>
              <T v="h1" color={run.on ? '#fff' : c.ink}>{mm}:{ss}</T>
            </View>
          </Row>
          <View style={{ alignItems: 'flex-end' }}>
            <T v="h1" color={run.on ? c.lime : c.ink}>{run.km} km</T>
            <T v="small" color={run.on ? 'rgba(255,255,255,0.6)' : c.stone}>{bags} bags picked</T>
          </View>
        </Row>
        {run.on ? (
          <Row gap={10}>
            <Btn kind="light" title="+1 bag" icon="shopping-bag" style={{ flex: 1 }} onPress={() => setBags((b) => b + 1)} />
            <Btn kind="accent" title="Finish" icon="flag" style={{ flex: 1 }} onPress={stopRun} />
          </Row>
        ) : (
          <Btn title="Start a run" icon="play" onPress={() => run.setOn(true)} />
        )}
        <T v="small" color={run.on ? 'rgba(255,255,255,0.6)' : c.stone} style={{ textAlign: 'center' }}>20 points per km · 30 points per bag</T>
      </View>
    </Screen>
  );
}

function SpotCard({ s, dist, onClose, onClean, onSquad }: { s: Spot; dist: number; onClose: () => void; onClean: () => void; onSquad: () => void }) {
  return (
    <Card style={{ padding: 10, gap: 14 }}>
      <View style={{ height: 210, borderRadius: 18, overflow: 'hidden' }}>
        <Image source={s.photo} style={{ width: '100%', height: '100%' }} contentFit="cover" transition={150} />
        <Row gap={6} style={{ position: 'absolute', left: 10, top: 10 }}>
          <Pill bg="rgba(255,255,255,0.92)" color={c.ink} icon="maximize">~{s.area} m²</Pill>
          <Pill bg="rgba(255,255,255,0.92)" color={c.ink} icon="navigation">{km(dist)}</Pill>
        </Row>
        <Pressable onPress={onClose} hitSlop={8} accessibilityLabel="Close" style={{ position: 'absolute', right: 10, top: 10, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(20,32,27,0.55)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="x" size={16} color="#fff" />
        </Pressable>
        <Row gap={4} style={{ position: 'absolute', left: 10, bottom: 10, backgroundColor: c.forest, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 }}>
          <Emoji e="🪙" size={14} />
          <T v="label" color={c.lime} style={{ fontFamily: f.bold }}>+{s.bounty} pts</T>
        </Row>
      </View>

      <View style={{ paddingHorizontal: 8, gap: 14 }}>
        <View style={{ gap: 2 }}>
          <T v="h2">{s.title}</T>
          <T v="small" color={c.stone}>{s.place}</T>
        </View>

        <Row gap={10}>
          <Faces list={s.reporters} size={26} />
          <T v="small" color={c.stone} style={{ flex: 1 }}>Reported by {s.reports} neighbours</T>
        </Row>

        <SpotFacts s={s} />

        <Row gap={10} style={{ paddingBottom: 6 }}>
          {s.crew > 3 && <Btn kind="outline" title="Call squad" icon="users" style={{ flex: 1 }} onPress={onSquad} />}
          <Btn title="I'll clean it" icon="check" style={{ flex: 1 }} onPress={onClean} />
        </Row>
      </View>
    </Card>
  );
}
