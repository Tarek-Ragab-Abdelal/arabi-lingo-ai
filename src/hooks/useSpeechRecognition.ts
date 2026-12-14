import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Listens to the learner through the browser's own speech recognition
 * (Web Speech API). Free and with no key: Chrome, Edge and Safari support it,
 * Firefox does not. In Chrome the audio is processed by Google's speech service.
 */

type RecognitionStatus = "idle" | "listening" | "error";

export type RecognitionError = "not-allowed" | "no-speech" | "network" | "unsupported" | "other";

interface MinimalRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type RecognitionCtor = new () => MinimalRecognition;

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isRecognitionSupported() {
  return getRecognitionCtor() !== null;
}

export const recognitionErrorText: Record<RecognitionError, string> = {
  "not-allowed": "اسمح للمتصفح باستخدام الميكروفون من إعدادات الموقع، ثم حاول مرة أخرى.",
  "no-speech": "لم نسمع شيئاً. اقترب من الميكروفون وتكلّم بعد الضغط مباشرة.",
  network: "التعرف على الكلام يحتاج اتصالاً بالإنترنت في هذا المتصفح.",
  unsupported: "متصفحك لا يدعم التعرف على الكلام. جرّب Chrome أو Edge أو Safari.",
  other: "تعذّر الاستماع، حاول مرة أخرى.",
};

export function useSpeechRecognition() {
  const [status, setStatus] = useState<RecognitionStatus>("idle");
  const [error, setError] = useState<RecognitionError | null>(null);
  const recRef = useRef<MinimalRecognition | null>(null);

  const stop = useCallback(() => {
    recRef.current?.stop();
  }, []);

  /** Resolves with the recognizer's alternatives, best first, or [] on error */
  const listen = useCallback((lang = "en-US") => {
    return new Promise<string[]>((resolve) => {
      const Ctor = getRecognitionCtor();
      if (!Ctor) {
        setError("unsupported");
        setStatus("error");
        resolve([]);
        return;
      }
      recRef.current?.abort();
      // stop anything being read aloud, or the recognizer hears the app itself
      window.speechSynthesis?.cancel();

      const rec = new Ctor();
      rec.lang = lang;
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      rec.continuous = false;
      recRef.current = rec;

      let alternatives: string[] = [];
      let failed = false;

      rec.onresult = (e) => {
        const first = e.results[0];
        alternatives = Array.from({ length: first.length }, (_, i) => first[i].transcript);
      };
      rec.onerror = (e) => {
        failed = e.error !== "aborted";
        const known: RecognitionError[] = ["not-allowed", "no-speech", "network"];
        const code = e.error === "service-not-allowed" ? "not-allowed" : e.error;
        if (failed) {
          setError(known.includes(code as RecognitionError) ? (code as RecognitionError) : "other");
        }
      };
      rec.onend = () => {
        recRef.current = null;
        if (failed) {
          setStatus("error");
          resolve([]);
          return;
        }
        if (alternatives.length === 0) {
          setError("no-speech");
          setStatus("error");
          resolve([]);
          return;
        }
        setStatus("idle");
        resolve(alternatives);
      };

      setError(null);
      setStatus("listening");
      try {
        rec.start();
      } catch {
        setError("other");
        setStatus("error");
        resolve([]);
      }
    });
  }, []);

  useEffect(() => () => recRef.current?.abort(), []);

  return { listen, stop, status, error, supported: isRecognitionSupported() };
}
