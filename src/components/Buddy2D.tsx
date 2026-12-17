import type { ReactNode } from 'react';
import type { Mood } from './Buddy';

export type BuddyKind = 'lola' | 'ajo' | 'pipo' | 'mochi' | 'bambu';
export const BUDDY_KINDS: { id: BuddyKind; name: string; blurb: string }[] = [
  { id: 'lola', name: 'Lola', blurb: 'Iberischer Luchs (3D)' },
  { id: 'ajo', name: 'Ajo', blurb: 'Kleiner Axolotl' },
  { id: 'pipo', name: 'Pipo', blurb: 'Flauschiges Küken' },
  { id: 'mochi', name: 'Mochi', blurb: 'Weiches Reiskuchen-Wesen' },
  { id: 'bambu', name: 'Bambú', blurb: 'Pandababy' },
];

const INK = '#3a2b2b';

/** Gesichtsausdruck je Stimmung – gemeinsam für alle 2D-Figuren */
function Face({ mood, cx, cy, sp = 13, eye = INK, cheek = '#ff8fab', mouth = INK }: { mood: Mood; cx: number; cy: number; sp?: number; eye?: string; cheek?: string; mouth?: string }) {
  const L = cx - sp, R = cx + sp;
  const dot = (x: number, r = 4.6, ox = 0, oy = 0) => (
    <g key={x}><circle cx={x + ox} cy={cy + oy} r={r} fill={eye} /><circle cx={x + ox - r * 0.32} cy={cy + oy - r * 0.35} r={r * 0.34} fill="#fff" /><circle cx={x + ox + r * 0.3} cy={cy + oy + r * 0.3} r={r * 0.16} fill="#fff" /></g>
  );
  const arc = (x: number) => <path key={x} d={`M${x - 5.5} ${cy + 2} Q${x} ${cy - 6} ${x + 5.5} ${cy + 2}`} stroke={eye} strokeWidth={3} strokeLinecap="round" fill="none" />;
  let eyes: ReactNode;
  switch (mood) {
    case 'happy': eyes = <>{arc(L)}{arc(R)}</>; break;
    case 'laugh': eyes = <>{[L, R].map((x, k) => <path key={x} d={k ? `M${x + 5} ${cy - 4} L${x - 3} ${cy} L${x + 5} ${cy + 4}` : `M${x - 5} ${cy - 4} L${x + 3} ${cy} L${x - 5} ${cy + 4}`} stroke={eye} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}</>; break;
    case 'cheer': eyes = <>{[L, R].map((x) => <g key={x}><circle cx={x} cy={cy} r={6.2} fill={eye} /><circle cx={x - 2} cy={cy - 2.2} r={2.3} fill="#fff" /><circle cx={x + 2.2} cy={cy + 1.8} r={1.2} fill="#fff" /><path d={`M${x + 7} ${cy - 9} l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4z`} fill="#ffc933" /></g>)}</>; break;
    case 'sad': eyes = <>{dot(L, 5, 0, 1)}{dot(R, 5, 0, 1)}<path d={`M${L - 6} ${cy - 8} L${L + 5} ${cy - 11}`} stroke={eye} strokeWidth={2.2} strokeLinecap="round" /><path d={`M${R + 6} ${cy - 8} L${R - 5} ${cy - 11}`} stroke={eye} strokeWidth={2.2} strokeLinecap="round" /><path d={`M${R + 3} ${cy + 7} q-3 5 0 7 q3 -2 0 -7z`} fill="#7fc8ff" /></>; break;
    case 'think': eyes = <>{dot(L, 4.4, 2, -1.5)}{dot(R, 4.4, 2, -1.5)}<path d={`M${R - 5} ${cy - 10} L${R + 6} ${cy - 12}`} stroke={eye} strokeWidth={2.2} strokeLinecap="round" /></>; break;
    case 'wow': eyes = <>{[L, R].map((x) => <g key={x}><circle cx={x} cy={cy} r={6.4} fill="#fff" stroke={eye} strokeWidth={2} /><circle cx={x} cy={cy} r={2.8} fill={eye} /></g>)}</>; break;
    default: eyes = <>{dot(L)}{dot(R)}</>;
  }
  const my = cy + 11;
  let m: ReactNode;
  switch (mood) {
    case 'happy': m = <path d={`M${cx - 6} ${my - 1} Q${cx} ${my + 8} ${cx + 6} ${my - 1}z`} fill="#c2415a" stroke={mouth} strokeWidth={2} strokeLinejoin="round" />; break;
    case 'cheer': case 'laugh': m = <g><path d={`M${cx - 8} ${my - 2} Q${cx} ${my + 13} ${cx + 8} ${my - 2}z`} fill="#c2415a" stroke={mouth} strokeWidth={2} strokeLinejoin="round" /><path d={`M${cx - 4} ${my + 5} Q${cx} ${my + 2} ${cx + 4} ${my + 5} Q${cx} ${my + 9} ${cx - 4} ${my + 5}z`} fill="#ff8fab" /></g>; break;
    case 'sad': m = <path d={`M${cx - 5} ${my + 3} Q${cx} ${my - 3} ${cx + 5} ${my + 3}`} stroke={mouth} strokeWidth={2.4} strokeLinecap="round" fill="none" />; break;
    case 'think': m = <path d={`M${cx - 4} ${my + 1} L${cx + 5} ${my - 1}`} stroke={mouth} strokeWidth={2.4} strokeLinecap="round" fill="none" />; break;
    case 'wow': m = <ellipse cx={cx} cy={my + 2} rx={3.6} ry={4.6} fill="#c2415a" stroke={mouth} strokeWidth={2} />; break;
    default: m = <path d={`M${cx - 5} ${my - 1} Q${cx} ${my + 5} ${cx + 5} ${my - 1}`} stroke={mouth} strokeWidth={2.4} strokeLinecap="round" fill="none" />;
  }
  return (
    <g>
      <ellipse cx={L - 8} cy={cy + 7} rx={6} ry={3.6} fill={cheek} opacity={0.65} />
      <ellipse cx={R + 8} cy={cy + 7} rx={6} ry={3.6} fill={cheek} opacity={0.65} />
      <g className="b2d-eyes">{eyes}</g>
      {m}
    </g>
  );
}

function Ajo({ mood }: { mood: Mood }) {
  const gill = (x: number, y: number, a: number, k: number) => (
    <g key={k} transform={`rotate(${a} ${x} ${y})`}><path d={`M${x} ${y} q${x < 60 ? -14 : 14} -3 ${x < 60 ? -22 : 22} -8`} stroke="#ff7ea6" strokeWidth={4.5} strokeLinecap="round" fill="none" /><circle cx={x + (x < 60 ? -23 : 23)} cy={y - 8} r={4.4} fill="#ff5f93" /></g>
  );
  return (
    <>
      <ellipse className="b2d-tail" cx={92} cy={96} rx={20} ry={9} fill="#ffb7cd" transform="rotate(-20 92 96)" />
      {[0, 1, 2].map((k) => gill(30, 52 + k * 11, -8 + k * 10, k))}
      {[0, 1, 2].map((k) => gill(90, 52 + k * 11, 8 - k * 10, k + 3))}
      <ellipse cx={60} cy={92} rx={27} ry={22} fill="#ffc6d8" />
      <ellipse cx={60} cy={98} rx={16} ry={13} fill="#fff1f5" />
      <ellipse cx={37} cy={100} rx={7} ry={5} fill="#ffb0c9" /><ellipse cx={83} cy={100} rx={7} ry={5} fill="#ffb0c9" />
      <ellipse cx={60} cy={58} rx={38} ry={34} fill="#ffc6d8" />
      <ellipse cx={60} cy={30} rx={13} ry={5} fill="#ffdce7" opacity={0.7} />
      <Face mood={mood} cx={60} cy={58} sp={15} cheek="#ff7ea6" />
    </>
  );
}
function Pipo({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M60 22 q-4 -12 -10 -14 M60 22 q1 -13 5 -16 M60 22 q6 -9 13 -8" stroke="#ffc21f" strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M48 104 v8 M44 112 h8 M72 104 v8 M68 112 h8" stroke="#ff9a1f" strokeWidth={3.5} strokeLinecap="round" />
      <ellipse cx={60} cy={66} rx={42} ry={40} fill="#ffe066" />
      <ellipse cx={60} cy={82} rx={26} ry={20} fill="#fff3b0" />
      <ellipse className="b2d-wing l" cx={21} cy={74} rx={9} ry={15} fill="#ffd23f" transform="rotate(14 21 74)" />
      <ellipse className="b2d-wing r" cx={99} cy={74} rx={9} ry={15} fill="#ffd23f" transform="rotate(-14 99 74)" />
      <Face mood={mood} cx={60} cy={58} sp={16} cheek="#ff9a6b" />
      <path d="M54 66 L66 66 L60 74z" fill="#ff9a1f" stroke="#e8800f" strokeWidth={1.5} strokeLinejoin="round" />
    </>
  );
}
function Mochi({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M60 24 q-3 -14 12 -16 q3 12 -12 16z" fill="#7ed957" /><path d="M60 24 q2 -8 9 -13" stroke="#4aa83a" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <ellipse cx={46} cy={110} rx={11} ry={6} fill="#ffd6e0" /><ellipse cx={74} cy={110} rx={11} ry={6} fill="#ffd6e0" />
      <path d="M60 22 C100 22 112 58 108 86 C106 104 90 108 60 108 C30 108 14 104 12 86 C8 58 20 22 60 22z" fill="#fffaf3" stroke="#f1dcc9" strokeWidth={2.5} />
      <path d="M26 44 q6 -14 22 -17" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.9} />
      <Face mood={mood} cx={60} cy={68} sp={17} cheek="#ffa3b8" />
    </>
  );
}
function Bambu({ mood }: { mood: Mood }) {
  return (
    <>
      <ellipse cx={60} cy={98} rx={28} ry={21} fill="#fff" stroke="#2b2b33" strokeWidth={2.5} />
      <ellipse cx={34} cy={96} rx={9} ry={14} fill="#2b2b33" transform="rotate(18 34 96)" /><ellipse cx={86} cy={96} rx={9} ry={14} fill="#2b2b33" transform="rotate(-18 86 96)" />
      <circle cx={22} cy={30} r={13} fill="#2b2b33" /><circle cx={98} cy={30} r={13} fill="#2b2b33" />
      <circle cx={22} cy={30} r={6} fill="#555" opacity={0.7} /><circle cx={98} cy={30} r={6} fill="#555" opacity={0.7} />
      <ellipse cx={60} cy={58} rx={40} ry={35} fill="#fff" stroke="#2b2b33" strokeWidth={2.5} />
      <ellipse cx={43} cy={58} rx={11} ry={13} fill="#2b2b33" transform="rotate(20 43 58)" /><ellipse cx={77} cy={58} rx={11} ry={13} fill="#2b2b33" transform="rotate(-20 77 58)" />
      <ellipse cx={60} cy={68} rx={5.5} ry={4} fill="#2b2b33" />
      <Face mood={mood} cx={60} cy={56} sp={17} eye="#fff" cheek="#ff8fab" />
      <path d="M52 73 Q60 80 68 73" stroke="#2b2b33" strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={mood === 'idle' ? 1 : 0} />
    </>
  );
}

/** Süße 2D-Figuren als Alternative zu Lola (alle selbst gezeichnet) */
export default function Buddy2D({ kind, mood, size }: { kind: Exclude<BuddyKind, 'lola'>; mood: Mood; size: number }) {
  const Body = { ajo: Ajo, pipo: Pipo, mochi: Mochi, bambu: Bambu }[kind];
  return (
    <svg className={`b2d m-${mood}`} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={kind}>
      <ellipse className="b2d-shadow" cx={60} cy={114} rx={30} ry={4.5} fill="rgba(0,0,0,.14)" />
      <g className="b2d-body"><Body mood={mood} /></g>
    </svg>
  );
}
