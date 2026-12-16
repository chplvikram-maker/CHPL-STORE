import { Language } from '../types/warehouse';

let activeUtterance: SpeechSynthesisUtterance | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  activeUtterance = null;
}

export function speakInstruction(
  text: string,
  lang: Language,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (!isSpeechSupported()) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const langTagMap: Record<Language, string> = {
    gu: 'gu-IN',
    hi: 'hi-IN',
    en: 'en-IN',
  };

  const targetLang = langTagMap[lang];
  utterance.lang = targetLang;
  utterance.rate = 0.88;
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    const exactMatch = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
    const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
    const fallbackIndian = voices.find((v) => v.lang.toLowerCase().includes('in'));
    if (exactMatch) {
      utterance.voice = exactMatch;
    } else if (prefixMatch) {
      utterance.voice = prefixMatch;
    } else if (fallbackIndian) {
      utterance.voice = fallbackIndian;
    }
  }

  utterance.onstart = () => {
    onStart?.();
  };
  utterance.onend = () => {
    activeUtterance = null;
    onEnd?.();
  };
  utterance.onerror = () => {
    activeUtterance = null;
    onEnd?.();
  };

  activeUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}
