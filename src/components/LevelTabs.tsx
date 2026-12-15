import { LEVELS, LEVEL_INFO, type Level } from '../types';

export function LevelTabs({ value, onChange, all }: { value: Level | 'all'; onChange: (l: Level | 'all') => void; all?: boolean }) {
  return (
    <div className="tabs" role="tablist" aria-label="Niveau">
      {all && <button role="tab" aria-selected={value === 'all'} className={value === 'all' ? 'on' : ''} onClick={() => onChange('all')}>Alle</button>}
      {LEVELS.map((l) => (
        <button key={l} role="tab" aria-selected={value === l} title={LEVEL_INFO[l].name} className={value === l ? 'on' : ''} onClick={() => onChange(l)}>{l}</button>
      ))}
    </div>
  );
}
