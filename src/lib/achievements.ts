import type { ProgressState } from '../types';

export interface Achievement { id: string; icon: string; title: string; desc: string; test: (p: ProgressState) => boolean }

const n = (o: object) => Object.keys(o).length;
const sumVerbs = (p: ProgressState) => Object.values(p.verbs).reduce((s, v) => s + v.ok + v.fail, 0);
const mature = (p: ProgressState) => Object.values(p.cards).filter((c) => c.interval >= 21).length;

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', icon: '🌱', title: 'Erster Schritt', desc: 'Erste XP gesammelt', test: (p) => p.xp > 0 },
  { id: 'xp100', icon: '⭐', title: '100 XP', desc: '100 XP gesammelt', test: (p) => p.xp >= 100 },
  { id: 'xp500', icon: '🌟', title: '500 XP', desc: '500 XP gesammelt', test: (p) => p.xp >= 500 },
  { id: 'xp2000', icon: '💫', title: '2000 XP', desc: '2000 XP gesammelt', test: (p) => p.xp >= 2000 },
  { id: 'xp10000', icon: '🏆', title: '10 000 XP', desc: 'Echte Ausdauer', test: (p) => p.xp >= 10000 },
  { id: 'streak3', icon: '🔥', title: '3 Tage', desc: '3 Tage in Folge gelernt', test: (p) => p.bestStreak >= 3 },
  { id: 'streak7', icon: '📅', title: 'Wochenstreak', desc: '7 Tage in Folge', test: (p) => p.bestStreak >= 7 },
  { id: 'streak30', icon: '🗓️', title: 'Monatsstreak', desc: '30 Tage in Folge', test: (p) => p.bestStreak >= 30 },
  { id: 'streak100', icon: '👑', title: '100 Tage', desc: '100 Tage in Folge', test: (p) => p.bestStreak >= 100 },
  { id: 'cards25', icon: '🃏', title: '25 Wörter', desc: '25 Wörter im Lernstapel', test: (p) => n(p.cards) >= 25 },
  { id: 'cards250', icon: '📚', title: '250 Wörter', desc: '250 Wörter im Lernstapel', test: (p) => n(p.cards) >= 250 },
  { id: 'cards1000', icon: '🧠', title: '1000 Wörter', desc: '1000 Wörter im Lernstapel', test: (p) => n(p.cards) >= 1000 },
  { id: 'mature50', icon: '💎', title: 'Fest im Kopf', desc: '50 Wörter langfristig gefestigt', test: (p) => mature(p) >= 50 },
  { id: 'lesson1', icon: '🗺️', title: 'Lektion geschafft', desc: 'Erste Lektion abgeschlossen', test: (p) => n(p.lessons) >= 1 },
  { id: 'lesson10', icon: '🧭', title: 'Entdecker', desc: '10 Lektionen abgeschlossen', test: (p) => n(p.lessons) >= 10 },
  { id: 'perfect', icon: '💯', title: 'Perfekt', desc: 'Lektion fehlerfrei gelöst', test: (p) => Object.values(p.lessons).some((l) => l.best >= 1) },
  { id: 'grammar5', icon: '📖', title: 'Grammatikfuchs', desc: '5 Grammatikthemen geübt', test: (p) => n(p.grammar) >= 5 },
  { id: 'verbs50', icon: '🔁', title: 'Verbenprofi', desc: '50 Verbformen trainiert', test: (p) => sumVerbs(p) >= 50 },
  { id: 'verbs300', icon: '⚡', title: 'Konjugations-Blitz', desc: '300 Verbformen trainiert', test: (p) => sumVerbs(p) >= 300 },
  { id: 'reading1', icon: '📰', title: 'Leseratte', desc: 'Ersten Text gelesen', test: (p) => Object.keys(p.reading).some((k) => !k.startsWith('h-')) },
  { id: 'writing1', icon: '✍️', title: 'Autor', desc: 'Ersten Text geschrieben', test: (p) => p.writing.length >= 1 },
  { id: 'speak', icon: '🎤', title: 'Sprechen', desc: 'Sprechtraining genutzt', test: (p) => p.skillXp.speaking > 0 },
  { id: 'listen', icon: '🎧', title: 'Gutes Ohr', desc: 'Hörtraining genutzt', test: (p) => p.skillXp.listening > 0 },
  { id: 'allround', icon: '🎯', title: 'Allrounder', desc: 'In allen 6 Fertigkeiten XP gesammelt', test: (p) => Object.values(p.skillXp).every((v) => v > 0) },
  { id: 'game1', icon: '🎮', title: 'Spielkind', desc: 'Erstes Lernspiel gespielt', test: (p) => n(p.games ?? {}) >= 1 },
  { id: 'game6', icon: '🕹️', title: 'Spielesammler', desc: '6 verschiedene Lernspiele gespielt', test: (p) => n(p.games ?? {}) >= 6 },
  { id: 'game50', icon: '🎲', title: 'Dauerzocker', desc: '50 Spielrunden', test: (p) => Object.values(p.games ?? {}).reduce((s, g) => s + g.plays, 0) >= 50 },
];
