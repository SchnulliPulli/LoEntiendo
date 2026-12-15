export type NavItem = readonly [to: string, icon: string, label: string, sub?: string];
export const NAV_GROUPS: { title: string | null; items: NavItem[] }[] = [
  { title: null, items: [['/', '🏠', 'Start']] },
  { title: 'Lernen', items: [['/lernpfad', '🗺️', 'Kurs', 'Einheiten & Lektionen'], ['/grammatik', '📖', 'Grammatik', 'Erklären & üben'], ['/nachschlagen', '🔍', 'Nachschlagen', 'Spickzettel & Konjugator']] },
  { title: 'Üben', items: [['/lernpartner', '💬', 'Gespräche', 'Rollenspiele mit Lola'], ['/vokabeltrainer', '🃏', 'Vokabeln', 'Karteikarten (SRS)'], ['/verbentrainer', '🔁', 'Verben', 'Konjugation drillen'], ['/spiele', '🎮', 'Spiele', '12 Lernspiele'], ['/wortschatz', '🧠', 'Wortlisten', 'Nach Thema & Einheit']] },
  { title: 'Fertigkeiten', items: [['/hoeren', '🎧', 'Hören'], ['/lesen', '📰', 'Lesen'], ['/sprechen', '🎤', 'Sprechen'], ['/schreiben', '✍️', 'Schreiben'], ['/pruefungen', '🎓', 'Prüfungen', 'DELE / SIELE']] },
  { title: 'Mein Bereich', items: [['/fortschritt', '📊', 'Fortschritt'], ['/sync', '💾', 'Sync & Backup'], ['/einstellungen', '⚙️', 'Einstellungen'], ['/datenschutz', '🔒', 'Datenschutz']] },
];
/** Untere Leiste auf dem Handy */
export const TABBAR: { to: string; icon: string; label: string; match: string[] }[] = [
  { to: '/', icon: '🏠', label: 'Start', match: ['/'] },
  { to: '/lernpfad', icon: '🗺️', label: 'Kurs', match: ['/lernpfad', '/lektion', '/grammatik'] },
  { to: '/ueben', icon: '🎯', label: 'Üben', match: ['/ueben', '/lernpartner', '/vokabeltrainer', '/verbentrainer', '/wortschatz', '/hoeren', '/lesen', '/sprechen', '/schreiben', '/pruefungen'] },
  { to: '/spiele', icon: '🎮', label: 'Spiele', match: ['/spiele'] },
];
