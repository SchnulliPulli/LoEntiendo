export type NavItem = readonly [to: string, icon: string, label: string, sub?: string];
export const NAV_GROUPS: { title: string | null; items: NavItem[] }[] = [
  { title: null, items: [['/', '🏠', 'Start']] },
  { title: 'Lernen', items: [['/mein-weg', '🧭', 'Mein Weg', 'Dein Plan für heute'], ['/lernpfad', '🗺️', 'Kurs', 'Einheiten & Lektionen'], ['/grammatik', '📖', 'Grammatik', 'Erklären & üben'], ['/verben-karte', '🌳', 'Verben-Mindmap', 'Alle Zeiten & Modi'], ['/nachschlagen', '🔍', 'Nachschlagen', 'Spickzettel & Konjugator'], ['/wortschatz', '🧠', 'Wortlisten', 'Nach Thema & Einheit'], ['/uebersetzer', '🌐', 'Übersetzer', 'Mit Erklärungen']] },
  { title: 'Üben', items: [['/aufwaermen', '☀️', 'Aufwärmen', '6 Fragen quer durch alles'], ['/wiederholen', '♻️', 'Wiederholen', 'Alles Gelernte auffrischen'], ['/mix', '🎲', 'Zufallstraining', 'Endlos aus allen Pools'], ['/fehler', '🩹', 'Fehlertraining', 'Fehler wiederholen'], ['/lernpartner', '💬', 'Gespräche', 'Rollenspiele mit Lola'], ['/vokabeltrainer', '🃏', 'Vokabeln', 'Karteikarten (SRS)'], ['/verbentrainer', '🔁', 'Verben', 'Konjugation drillen'], ['/spiele', '🎮', 'Spiele', '18 Lernspiele']] },
  { title: 'Fertigkeiten', items: [['/hoeren', '🎧', 'Hören'], ['/lesen', '📰', 'Lesen'], ['/sprechen', '🎤', 'Sprechen'], ['/schreiben', '✍️', 'Schreiben'], ['/pruefungen', '🎓', 'Prüfungen', 'DELE / SIELE']] },
  { title: 'Mein Bereich', items: [['/fortschritt', '📊', 'Fortschritt'], ['/sync', '💾', 'Sync & Backup'], ['/einstellungen', '⚙️', 'Einstellungen'], ['/datenschutz', '🔒', 'Datenschutz']] },
];
/** Untere Leiste auf dem Handy */
export const TABBAR: { to: string; icon: string; label: string; match: string[] }[] = [
  { to: '/', icon: '🏠', label: 'Start', match: ['/'] },
  { to: '/lernpfad', icon: '🗺️', label: 'Kurs', match: ['/lernpfad', '/lektion', '/grammatik', '/verben-karte'] },
  { to: '/ueben', icon: '🎯', label: 'Üben', match: ['/ueben', '/wiederholen', '/mix', '/fehler', '/lernpartner', '/vokabeltrainer', '/verbentrainer', '/wortschatz', '/hoeren', '/lesen', '/sprechen', '/schreiben', '/pruefungen'] },
  { to: '/spiele', icon: '🎮', label: 'Spiele', match: ['/spiele'] },
];
