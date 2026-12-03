"use client";

import { Crosshair, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function SignalControls({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [separation, setSeparation] = useState(32);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const stage = viewport.current;
    const attitude = stage?.querySelector<SVGGElement>(".signal-attitude");
    const cursor = stage?.querySelector<HTMLElement>(".signal-cursor");
    if (!stage || !attitude || !cursor) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0;
    let y = 0;
    let lastX: number | undefined;
    let frame = 0;

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastX = undefined;
      if (attitude) attitude.style.transform = "";
      if (cursor) cursor.style.opacity = "";
    }

    function move(event: PointerEvent) {
      if (!stage || !attitude || !cursor || !playing || reducedMotion.matches || !event.isPrimary) return;
      const touch = event.pointerType === "touch";
      if (touch && !event.buttons) return;
      const rect = stage.getBoundingClientRect();
      x = (event.clientX - rect.left) / rect.width - .5;
      y = (event.clientY - rect.top) / rect.height - .5;
      const impulse = Math.max(-9, Math.min(9, (event.clientX - (lastX ?? event.clientX)) * .18));
      lastX = event.clientX;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        attitude.style.transform = `translate(${x * 24 + impulse}px, ${y * 17}px) rotateX(${-y * 28}deg) rotateY(${x * 38}deg) rotateZ(${x * 5}deg)`;
        if (!touch) {
          cursor.style.transform = `translate(${(x + .5) * rect.width}px, ${(y + .5) * rect.height}px)`;
          cursor.style.opacity = "1";
        }
      });
    }

    function visibility() {
      reset();
      stage?.toggleAttribute("data-hidden", document.hidden);
    }

    const observer = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute("data-offscreen", !entry.isIntersecting);
      if (!entry.isIntersecting) reset();
    });
    observer.observe(stage);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", reset);
    stage.addEventListener("pointercancel", reset);
    stage.addEventListener("pointerup", reset);
    reducedMotion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", visibility);

    return () => {
      observer.disconnect();
      reset();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", reset);
      stage.removeEventListener("pointercancel", reset);
      stage.removeEventListener("pointerup", reset);
      reducedMotion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playing]);

  return (
    <figure className="signal">
      <div className="signal-board" ref={viewport} data-playing={playing}>
        <div className="signal-board-label mono" aria-hidden="true"><span>SM / 003</span><span>DEPTH STUDY</span></div>
        <div className="signal-art" style={{ "--separation": `${separation * .27}px` } as React.CSSProperties}>
          {children}
        </div>
        <span className="signal-cursor" aria-hidden="true"><Crosshair size={26} strokeWidth={1} /></span>
        <span className="signal-file mono" aria-hidden="true">FIG_01 <span> / </span> SIGNAL FIELD</span>
      </div>
      <div className="signal-controls">
        <label className="mono" htmlFor="signal-depth">Layer offset</label>
        <input id="signal-depth" type="range" min="0" max="100" value={separation} onChange={(event) => setSeparation(event.currentTarget.valueAsNumber)} />
        <output className="mono" htmlFor="signal-depth" aria-hidden="true">{separation}%</output>
        <button className="icon-button motion-toggle" type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause signal motion" : "Play signal motion"}>
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
      </div>
      <figcaption><span>Fig. 01 — An interface in motion.</span><span className="signal-instructions">Move or swipe to shift the field.</span></figcaption>
    </figure>
  );
}
