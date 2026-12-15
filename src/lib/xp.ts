export const todayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function daysBetween(a: string, b: string): number {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000);
}

/** XP-Schwellen: Stufe n braucht 100·n² XP gesamt */
export function levelFromXp(xp: number) {
  const lvl = Math.floor(Math.sqrt(xp / 100)) + 1;
  const base = 100 * (lvl - 1) ** 2;
  const next = 100 * lvl ** 2;
  return { lvl, into: xp - base, span: next - base };
}
