# Roadmap

## Phase 1 – Grundgerüst ✅
Struktur, alle Fertigkeiten, SRS, Einstufung, Gamification, lokale Speicherung.

## Phase 2 – Inhalte (wartet auf Materialien)
- [ ] Alle 48 Grammatikthemen aus dem Lehrplan schreiben
- [ ] Lernpfad: je Niveau 10–20 Units
- [ ] Wortschatz: ~500 (A1) bis ~8 000 (C2) Einträge, thematisch + Frequenz
- [ ] Lese-/Hörtexte mit Muttersprachler-Audio (ES, MX, AR, CO, CL)
- [ ] Größerer Einstufungstest (adaptiv, 40+ Items)

## Phase 3 – Profi-Funktionen
- [ ] KI-Feedback zu Schreib- und Sprechaufgaben (Fehlerkategorien, Korrekturvorschläge, Stil) via Claude API über eigenes Backend
- [ ] KI-Gesprächspartner (Rollenspiele, Register wählbar)
- [ ] Aussprache-Scoring auf Phonem-Ebene (Azure/Whisper)
- [x] Zeitgesteuerte DELE-Probeprüfung A1–C2 (volle Fragenzahl bei Lesen und Hören) mit Selbsteinschätzung; zwei Fassungen je Niveau, Übungsvorschläge aus den Fehlern (auch in der Tagesrunde), SIELE
- [ ] Adaptive Wiederholung: Fehler aus Übungen füttern SRS automatisch
- [ ] Konjugationstrainer (alle Zeiten/Modi, Unregelmäßigkeiten) und Verbtabellen
- [ ] Wörterbuch-Lookup & „Satz speichern“ aus Lesetexten
- [ ] Videos/Podcasts mit interaktiven Untertiteln

## Phase 4 – Plattform
- [ ] Konten & Sync (Supabase/Firebase), Geräteübergreifender Fortschritt
- [ ] PWA mit Offline-Cache & Push-Erinnerungen
- [ ] Lehrer-/Klassenmodus, Ranglisten, Abzeichen
- [ ] Mehrsprachige Oberfläche (de, en)
- [ ] Barrierefreiheit-Audit (WCAG 2.2 AA), E2E-Tests (Playwright)
