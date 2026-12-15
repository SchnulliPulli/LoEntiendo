import { speak, ttsSupported } from '../lib/speech';
import { useProgress } from '../store';

export function SpeakButton({ text, label = '🔊' }: { text: string; label?: string }) {
  const { settings } = useProgress();
  if (!ttsSupported()) return null;
  return (
    <button className="icon-btn" type="button" aria-label={`Vorlesen: ${text}`} onClick={() => speak(text, settings)}>
      {label}
    </button>
  );
}
