"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore } from "react";

const key = "portfolio_sound_enabled";
let preference: boolean | undefined;
const listeners = new Set<() => void>();

function getPreference() {
  if (preference !== undefined) return preference;
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function SoundControl() {
  const enabled = useSyncExternalStore(subscribe, getPreference, () => false);
  const context = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const lastPlayed = useRef(-Infinity);

  async function play() {
    if (!getPreference() || document.hidden || !window.AudioContext || performance.now() - lastPlayed.current < 180) return;
    lastPlayed.current = performance.now();
    try {
      // Create and resume inside the actual gesture; only the synthesizer is lazy-loaded.
      const audio = context.current ??= new AudioContext();
      if (!gain.current) {
        gain.current = audio.createGain();
        gain.current.connect(audio.destination);
      }
      gain.current.gain.value = 1;
      const ready = audio.resume();
      const { playNote } = await import("@/lib/interaction-audio");
      await ready;
      if (audio.state === "running" && getPreference() && !document.hidden) playNote(audio, gain.current);
    } catch {
      // Audio is optional on browsers or environments that disable Web Audio.
    }
  }

  function setEnabled(value: boolean) {
    preference = value;
    try {
      localStorage.setItem(key, String(value));
    } catch {
      // In-memory preference still applies.
    }
    listeners.forEach((listener) => listener());
  }

  useEffect(() => {
    function playClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.target.closest(".sound-toggle")) return;
      if (event.target.closest("a, button:not(:disabled), summary")) void play();
    }

    function pause() {
      if (document.hidden && context.current?.state === "running") {
        if (gain.current) gain.current.gain.value = 0;
        void context.current.suspend().catch(() => {});
      }
    }

    document.addEventListener("click", playClick);
    document.addEventListener("visibilitychange", pause);
    return () => {
      document.removeEventListener("click", playClick);
      document.removeEventListener("visibilitychange", pause);
      void context.current?.close().catch(() => {});
      context.current = null;
      gain.current = null;
    };
  }, []);

  return (
    <button className="icon-button sound-toggle" type="button" aria-label="Interaction sound" aria-pressed={enabled}
      onClick={() => {
        const next = !enabled;
        setEnabled(next);
        if (next) {
          lastPlayed.current = -Infinity;
          void play();
        } else if (context.current) {
          if (gain.current) gain.current.gain.value = 0;
          void context.current.suspend().catch(() => {});
        }
      }}>
      {enabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
    </button>
  );
}
