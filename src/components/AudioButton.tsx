import { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { Language } from '../types/warehouse';
import { speakInstruction, stopSpeaking, isSpeechSupported } from '../utils/audio';
import { t, UI_STRINGS } from '../data/translations';

interface AudioButtonProps {
  text: string;
  lang: Language;
  compact?: boolean;
  className?: string;
}

export function AudioButton({ text, lang, compact = false, className = '' }: AudioButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const supported = isSpeechSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [text, lang]);

  if (!supported) {
    return null;
  }

  const handleToggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      speakInstruction(
        text,
        lang,
        () => setSpeaking(true),
        () => setSpeaking(false)
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={speaking ? t(UI_STRINGS.stopAudio, lang) : t(UI_STRINGS.listenAudio, lang)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
        compact ? 'min-h-[44px] px-3.5 py-2 text-sm' : 'min-h-[48px] px-4 py-2.5 text-base'
      } ${
        speaking
          ? 'bg-orange-600 text-white hover:bg-orange-700'
          : 'bg-slate-900 text-white hover:bg-slate-800'
      } ${className}`}
    >
      {speaking ? <Square className="h-4 w-4 fill-current shrink-0" /> : <Volume2 className="h-5 w-5 shrink-0" />}
      <span>{speaking ? t(UI_STRINGS.stopAudio, lang) : t(UI_STRINGS.listenAudio, lang)}</span>
    </button>
  );
}
