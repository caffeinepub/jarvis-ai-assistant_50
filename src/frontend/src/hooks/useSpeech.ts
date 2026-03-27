import { useCallback, useEffect, useRef, useState } from "react";

const PREFERRED_VOICES = [
  "Google UK English Male",
  "Microsoft David Desktop - English (United States)",
  "Microsoft David",
  "Google UK English Female",
  "en-GB",
];

function pickVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  for (const name of PREFERRED_VOICES) {
    const match = voices.find((v) => v.name.includes(name) || v.lang === name);
    if (match) return match;
  }
  // Fall back to any English voice
  return voices.find((v) => v.lang.startsWith("en")) ?? voices[0] ?? null;
}

export function useSpeech() {
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  // Load voices — they may not be available synchronously
  useEffect(() => {
    const load = () => {
      voiceRef.current = pickVoice(window.speechSynthesis.getVoices());
    };
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () =>
      window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!voiceEnabled) return;
      // Cancel any in-progress speech
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      if (voiceRef.current) utt.voice = voiceRef.current;
      utt.pitch = 0.85;
      utt.rate = 0.95;
      utt.volume = 1;
      window.speechSynthesis.speak(utt);
    },
    [voiceEnabled],
  );

  const toggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      if (prev) window.speechSynthesis.cancel();
      return !prev;
    });
  }, []);

  return { speak, voiceEnabled, toggleVoice };
}
