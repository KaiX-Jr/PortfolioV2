"use client";

import { Maximize, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function SignalControls({ artwork, children }: { artwork: ReactNode; children: ReactNode }) {
  const viewport = useRef<HTMLElement>(null);
  const [separation, setSeparation] = useState(38);
  const [playing, setPlaying] = useState(true);
  const [loupe, setLoupe] = useState(false);

  useEffect(() => {
    const board = viewport.current;
    if (!board) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let lastX: number | undefined;
    let frame = 0;

    function reset() {
      cancelAnimationFrame(frame);
      lastX = undefined;
      board?.removeAttribute("data-pointer");
      board?.style.removeProperty("--lens-x");
      board?.style.removeProperty("--lens-y");
      board?.style.removeProperty("--pointer-bleed");
    }

    function move(event: PointerEvent) {
      if (!board || document.hidden || !playing || reducedMotion.matches || !event.isPrimary) return;
      if (event.pointerType === "touch" && !event.buttons) return;

      const impulse = Math.max(-9, Math.min(9, (event.clientX - (lastX ?? event.clientX)) * .35));
      lastX = event.clientX;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = board.getBoundingClientRect();
        board.style.setProperty("--lens-x", `${(event.clientX - rect.left) / rect.width * 100}%`);
        board.style.setProperty("--lens-y", `${(event.clientY - rect.top) / rect.height * 100}%`);
        board.style.setProperty("--pointer-bleed", `${impulse}px`);
        board.setAttribute("data-pointer", "");
      });
    }

    function visibility() {
      reset();
      board?.toggleAttribute("data-hidden", document.hidden);
    }

    const observer = new IntersectionObserver(([entry]) => {
      board.toggleAttribute("data-offscreen", !entry.isIntersecting);
      if (!entry.isIntersecting) reset();
    });
    observer.observe(board);
    board.addEventListener("pointermove", move);
    board.addEventListener("pointerleave", reset);
    board.addEventListener("pointercancel", reset);
    board.addEventListener("pointerup", reset);
    reducedMotion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", visibility);

    return () => {
      observer.disconnect();
      reset();
      board.removeEventListener("pointermove", move);
      board.removeEventListener("pointerleave", reset);
      board.removeEventListener("pointercancel", reset);
      board.removeEventListener("pointerup", reset);
      reducedMotion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playing]);

  return (
    <div className="hero-proof">
      <figure
        className="signal-board"
        id="signal-image"
        ref={viewport}
        data-playing={playing}
        data-loupe={loupe}
        style={{ "--separation": `${separation * .3}px` } as CSSProperties}
      >
        {artwork}
        <div className="signal-loupe-ring" aria-hidden="true"><span className="mono">LOUPE / 1.8×</span></div>
        <figcaption className="signal-file mono">
          <span className="signal-swatches" aria-hidden="true" />
          <span>Fig. 01 — An interface in motion.<small>Point or swipe to inspect.</small></span>
        </figcaption>
      </figure>
      <div className="hero-card">
        {children}
        <div className="signal-controls">
          <label className="mono" htmlFor="signal-depth">Layer offset</label>
          <input id="signal-depth" type="range" min="0" max="100" value={separation} onChange={(event) => setSeparation(event.currentTarget.valueAsNumber)} />
          <output className="mono" htmlFor="signal-depth" aria-hidden="true">{separation}%</output>
          <button className="icon-button" type="button" onClick={() => setLoupe(!loupe)} aria-label="Artwork loupe" aria-controls="signal-image" aria-pressed={loupe}>
            <Maximize size={17} aria-hidden="true" />
          </button>
          <button className="icon-button motion-toggle" type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause signal motion" : "Play signal motion"} aria-controls="signal-image">
            {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
