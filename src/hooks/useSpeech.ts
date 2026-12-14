import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

/**
 * Reads English text aloud with the browser's own speech engine.
 * Only one thing speaks at a time across the app; `speakingKey` tells a
 * component whether the current utterance is its own.
 */

let activeKey: string | null = null;
const listeners = new Set<(key: string | null) => void>();

function setActive(key: string | null) {
  activeKey = key;
  listeners.forEach((l) => l(key));
}

function pickVoice(lang: string) {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === lang && v.localService) ??
    voices.find((v) => v.lang === lang) ??
    voices.find((v) => v.lang.startsWith(lang.split("-")[0]))
  );
}

export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function useSpeech() {
  const [speakingKey, setSpeakingKey] = useState<string | null>(activeKey);

  useEffect(() => {
    listeners.add(setSpeakingKey);
    return () => {
      listeners.delete(setSpeakingKey);
    };
  }, []);

  const stop = useCallback(() => {
    if (!isSpeechSupported()) return;
    window.speechSynthesis.cancel();
    setActive(null);
  }, []);

  const speak = useCallback(
    (key: string, text: string, { lang = "en-US", rate = 0.9 } = {}) => {
      if (!isSpeechSupported()) {
        toast.error("المتصفح لا يدعم النطق الصوتي، جرّب Chrome أو Safari");
        return;
      }
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      const voice = pickVoice(lang);
      if (voice) utterance.voice = voice;

      utterance.onstart = () => setActive(key);
      utterance.onend = () => {
        if (activeKey === key) setActive(null);
      };
      utterance.onerror = (e) => {
        if (activeKey === key) setActive(null);
        // "interrupted" and "canceled" happen when another word starts; not an error for the learner
        if (e.error !== "interrupted" && e.error !== "canceled") {
          toast.error("تعذّر تشغيل النطق، حاول مرة أخرى");
        }
      };

      setActive(key);
      window.speechSynthesis.speak(utterance);
    },
    [],
  );

  // Stop speaking when the page that started it goes away
  useEffect(() => stop, [stop]);

  return { speak, stop, speakingKey };
}
