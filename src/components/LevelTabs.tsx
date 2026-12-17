import { useT } from '../store';
import { LEVELS, LEVEL_INFO, type Level } from '../types';

export function LevelTabs({ value, onChange, all }: { value: Level | 'all'; onChange: (l: Level | 'all') => void; all?: boolean }) {
  const t = useT();
  return (
    <div className="lvlseg" role="tablist" aria-label={t('Niveau')} style={{ ['--n' as string]: LEVELS.length + (all ? 1 : 0) }}>
      {all && <button role="tab" aria-selected={value === 'all'} className={value === 'all' ? 'on' : ''} onClick={() => onChange('all')}>{t('Alle')}</button>}
      {LEVELS.map((l) => (
        <button key={l} role="tab" aria-selected={value === l} title={t(LEVEL_INFO[l].name)} className={value === l ? 'on' : ''} onClick={() => onChange(l)}>{l}</button>
      ))}
    </div>
  );
}
