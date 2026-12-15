import { useEffect } from 'react';
import { HashRouter, Route, Routes, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Exams from './pages/Exams';
import { GamePage, GamesHub } from './pages/Games';
import Practice from './pages/Practice';
import Reference from './pages/Reference';
import { GrammarList, GrammarTopicPage } from './pages/Grammar';
import LessonPage from './pages/LessonPage';
import Listening from './pages/Listening';
import Partner from './pages/Partner';
import Privacy from './pages/Privacy';
import Path from './pages/Path';
import Placement from './pages/Placement';
import Progress from './pages/Progress';
import Reading from './pages/Reading';
import Settings from './pages/Settings';
import Speaking from './pages/Speaking';
import Sync from './pages/Sync';
import VerbTrainer from './pages/VerbTrainer';
import Vocab from './pages/Vocab';
import VocabTrainer from './pages/VocabTrainer';
import Writing from './pages/Writing';
import { useProgress } from './store';

export default function App() {
  const { settings } = useProgress();
  useEffect(() => { document.documentElement.dataset.theme = settings.theme; document.documentElement.dataset.style = settings.style; }, [settings.theme, settings.style]);
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="lernpfad" element={<Path />} />
          <Route path="lektion/:id" element={<LessonPage />} />
          <Route path="grammatik" element={<GrammarList />} />
          <Route path="grammatik/:id" element={<GrammarTopicPage />} />
          <Route path="wortschatz" element={<Vocab />} />
          <Route path="hoeren" element={<Listening />} />
          <Route path="lesen" element={<Reading />} />
          <Route path="sprechen" element={<Speaking />} />
          <Route path="schreiben" element={<Writing />} />
          <Route path="pruefungen" element={<Exams />} />
          <Route path="einstufung" element={<Placement />} />
          <Route path="fortschritt" element={<Progress />} />
          <Route path="sync" element={<Sync />} />
          <Route path="vokabeltrainer" element={<VocabTrainer />} />
          <Route path="verbentrainer" element={<VerbTrainer />} />
          <Route path="einstellungen" element={<Settings />} />
          <Route path="spiele" element={<GamesHub />} />
          <Route path="spiele/:id" element={<GameRoute />} />
          <Route path="nachschlagen" element={<Reference />} />
          <Route path="ueben" element={<Practice />} />
          <Route path="lernpartner" element={<Partner />} />
          <Route path="datenschutz" element={<Privacy />} />
          <Route path="*" element={<p>Seite nicht gefunden.</p>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

function GameRoute() { const { id } = useParams(); return <GamePage key={id} />; }
