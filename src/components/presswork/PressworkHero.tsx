"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Download } from "lucide-react";
import { HERO_MEDIA, PORTFOLIO_BRAND, PORTFOLIO_COPY } from "@/lib/presswork";
import heroPoster from "../../../public/images/samurai-hero.webp";
import type { RisographHandle, RisographMetrics } from "./RisographStage";

const RisographStage = dynamic(() => import("./RisographStage").then((module) => module.RisographStage), { ssr: false });

const LOUPE_MODES = ["coarse dot", "line screen", "stochastic grain", "off-register dots"] as const;
const MAX_DX = 0.035;
const MAX_DY = 0.012;

function formatMm(val: number): string {
  return `${val >= 0 ? "+" : "−"}${Math.abs(val * 120).toFixed(1)}`;
}

interface PressworkHeroProps {
  theme: "light" | "dark";
  onPlayClick: () => void;
  onAnchor: (href: string) => void;
}

export function PressworkHero({ theme, onPlayClick, onAnchor }: PressworkHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const posterRef = useRef<HTMLImageElement | null>(null);
  const stageRef = useRef<RisographHandle | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const lensTagRef = useRef<HTMLDivElement | null>(null);
  const lensBounds = useRef({ tagWidth: 150, heroWidth: 0 });

  const [dragging, setDragging] = useState(false);
  const [sliderVal, setSliderVal] = useState(0);
  const [regText, setRegText] = useState("x +0.5 mm · y −0.3 mm");
  const [lensLabel, setLensLabel] = useState("coarse dot");
  const [passInfo, setPassInfo] = useState<{ count: number; visible: boolean }>({ count: 1, visible: false });
  const [hintDone, setHintDone] = useState(false);

  const dragOrigin = useRef<{ x: number; y: number } | null>(null);
  const holdReleaseTimer = useRef<number>(0);
  const sliderLockUntil = useRef<number>(0);
  const passHideTimer = useRef<number>(0);
  const lastMx = useRef<number>(Number.NaN);
  const lastMy = useRef<number>(Number.NaN);
  const lastSlider = useRef(0);
  const lastReg = useRef<string>("");
  const lastLensMode = useRef<string>("");
  const lastLensPos = useRef<{ x: number; y: number }>({ x: -1, y: -1 });

  const syncScroll = useCallback(() => {
    const hero = heroRef.current;
    if (!hero || !stageRef.current) return;
    const prog = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight)));
    stageRef.current.setScroll(prog);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [syncScroll]);

  useEffect(() => {
    const tag = lensTagRef.current;
    if (!tag) return;
    const observer = new ResizeObserver(() => {
      lensBounds.current.tagWidth = tag.offsetWidth || 150;
    });
    observer.observe(tag);
    return () => observer.disconnect();
  }, []);

  const handleGeometry = useCallback((g: { imgW: number; imgH: number; left: number; top: number }) => {
    const hero = heroRef.current;
    const poster = posterRef.current;
    if (!hero || !poster) return;
    lensBounds.current.heroWidth = hero.clientWidth;
    poster.style.setProperty("--pw", `${g.imgW}px`);
    poster.style.setProperty("--ph", `${g.imgH}px`);
    poster.style.setProperty("--poster-transform", `translate(${g.left}px, ${g.top}px)`);
  }, []);

  const handlePass = useCallback(() => {
    setPassInfo((prev) => ({ count: prev.count + 1, visible: true }));
    window.clearTimeout(passHideTimer.current);
    passHideTimer.current = window.setTimeout(() => {
      setPassInfo((prev) => ({ ...prev, visible: false }));
    }, 1700);
  }, []);

  const handleFrame = useCallback((m: RisographMetrics) => {
    const reg = `x ${formatMm(m.offX)} mm · y ${formatMm(m.offY)} mm`;
    if (reg !== lastReg.current) {
      lastReg.current = reg;
      setRegText(reg);
    }

    if (!dragOrigin.current && performance.now() > sliderLockUntil.current) {
      const nextSlider = Math.round(((m.offX - HERO_MEDIA.restOffset[0]) / MAX_DX) * 100);
      if (nextSlider !== lastSlider.current) {
        lastSlider.current = nextSlider;
        setSliderVal(nextSlider);
      }
    }

    const idx = ((Math.round(m.mode) % 4) + 4) % 4;
    const nextLens = LOUPE_MODES[idx] + (m.rough > 0.35 ? ", rough" : "");
    if (nextLens !== lastLensMode.current) {
      lastLensMode.current = nextLens;
      setLensLabel(nextLens);
    }

    const tag = lensTagRef.current;
    if (tag) {
      const { tagWidth: tagW, heroWidth: heroW } = lensBounds.current;
      let tx = Math.round(m.lensX + m.lensR * 0.7);
      const ty = Math.round(m.lensY + m.lensR * 0.74);
      if (tx + tagW > heroW - 6) {
        tx = Math.round(m.lensX - m.lensR * 0.7 - tagW);
      }
      if (tx < 6) tx = 6;
      if (tx !== lastLensPos.current.x || ty !== lastLensPos.current.y) {
        lastLensPos.current = { x: tx, y: ty };
        tag.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
    }

    const mx = Math.round(m.offX * 330 * 10) / 10;
    const my = Math.round(-m.offY * 330 * 10) / 10;
    if (mx !== lastMx.current || my !== lastMy.current) {
      lastMx.current = mx;
      lastMy.current = my;
      headlineRef.current?.style.setProperty("--mx", String(mx));
      headlineRef.current?.style.setProperty("--my", String(my));
    }
  }, []);

  const isInteractiveTarget = (target: EventTarget | null) =>
    target instanceof Element && !!target.closest("a, button, input, select, textarea, label, .hero-bar");

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button > 0 || isInteractiveTarget(e.target)) return;
    dragOrigin.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    window.clearTimeout(holdReleaseTimer.current);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragOrigin.current || !heroRef.current || !stageRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const dx = Math.max(-MAX_DX, Math.min(MAX_DX, HERO_MEDIA.restOffset[0] + ((e.clientX - dragOrigin.current.x) / rect.width) * 0.11));
    const dy = Math.max(-MAX_DY, Math.min(MAX_DY, HERO_MEDIA.restOffset[1] - ((e.clientY - dragOrigin.current.y) / rect.height) * 0.05));
    stageRef.current.hold(dx, dy);
  };

  const endDrag = () => {
    if (!dragOrigin.current) return;
    dragOrigin.current = null;
    setDragging(false);
    stageRef.current?.hold(null);
    setHintDone(true);
  };

  const onRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    lastSlider.current = val;
    setSliderVal(val);
    const norm = val / 100;
    stageRef.current?.hold(HERO_MEDIA.restOffset[0] + norm * MAX_DX, HERO_MEDIA.restOffset[1] - norm * MAX_DY);
    sliderLockUntil.current = performance.now() + 1800;
    window.clearTimeout(holdReleaseTimer.current);
    holdReleaseTimer.current = window.setTimeout(() => stageRef.current?.hold(null), 1800);
    setHintDone(true);
  };

  const beforeWords = PORTFOLIO_COPY.hero.headlineBefore.split(" ");
  const accentWords = PORTFOLIO_COPY.hero.headlineAccent.split(" ");

  const paperHex = theme === "dark" ? "#24242F" : HERO_MEDIA.paper;
  const inkAHex = theme === "dark" ? "#EFE6D6" : HERO_MEDIA.inkA;

  return (
    <section
      ref={heroRef}
      className={`hero${dragging ? " dragging" : ""}`}
      id="top"
      aria-label="Intro"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Image className="hero-poster" ref={posterRef} src={heroPoster} unoptimized loading="eager" fetchPriority="high" alt="" />
      <RisographStage
        ref={stageRef}
        posterRef={posterRef}
        paperColor={paperHex}
        inkAColor={inkAHex}
        inkBColor={HERO_MEDIA.inkB}
        onReady={syncScroll}
        onGeometry={handleGeometry}
        onPass={handlePass}
        onFrame={handleFrame}
      />

      <div className="marks" aria-hidden="true">
        <svg className="crop tl" viewBox="0 0 40 40">
          <path d="M2 24H16M24 2V16" />
        </svg>
        <svg className="crop tr" viewBox="0 0 40 40">
          <path d="M2 24H16M24 2V16" />
        </svg>
        <svg className="crop bl" viewBox="0 0 40 40">
          <path d="M2 24H16M24 2V16" />
        </svg>
        <svg className="crop br" viewBox="0 0 40 40">
          <path d="M2 24H16M24 2V16" />
        </svg>
        <svg className="regmark r1" viewBox="-16 -16 32 32">
          <circle className="o" cx="1.5" cy="1" r="7" />
          <path className="o" d="M-13 1H15M1.5 -12V14" />
          <circle cx="0" cy="0" r="7" />
          <path d="M-14 0H14M0 -13V13" />
        </svg>
        <svg className="regmark r2" viewBox="-16 -16 32 32">
          <circle className="o" cx="1.5" cy="1" r="7" />
          <path className="o" d="M-13 1H15M1.5 -12V14" />
          <circle cx="0" cy="0" r="7" />
          <path d="M-14 0H14M0 -13V13" />
        </svg>
        <div className="slug">
          <span className="sw s1" />
          <span className="sw s2" />
          <span className="sw s3" />
          <span className="sw s4" />
          <span className="ramp" />
          <span className="slug-t">{PORTFOLIO_COPY.hero.slug}</span>
        </div>
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <span className="chip" data-intro="eyebrow">
            <i className="dot" />
            <span>{PORTFOLIO_COPY.hero.eyebrow}</span>
          </span>

          <h1 ref={headlineRef} aria-label={`${PORTFOLIO_COPY.hero.headlineBefore} ${PORTFOLIO_COPY.hero.headlineAccent}`}>
            {beforeWords.map((word, idx) => (
              <span key={`b-${idx}`}>
                <span className="w-mask">
                  <span className="w" style={{ ["--wi" as string]: idx }}>
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
            <em>
              {accentWords.map((word, idx) => (
                <span key={`a-${idx}`}>
                  <span className="w-mask">
                    <span className="w" style={{ ["--wi" as string]: beforeWords.length + idx }}>
                      {word}
                    </span>
                  </span>
                  {idx < accentWords.length - 1 ? " " : ""}
                </span>
              ))}
            </em>
          </h1>

          <p className="hero-sub" data-intro="sub">
            {PORTFOLIO_COPY.hero.sub}
          </p>

          <div className="hero-cta">
            <a
              className="btn solid"
              href="#projects"
              data-intro="cta"
              onClick={(e) => {
                e.preventDefault();
                onPlayClick();
                onAnchor("#projects");
              }}
            >
              <span>{PORTFOLIO_COPY.hero.cta1}</span>
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
            <a
              className="btn ghost"
              href={PORTFOLIO_BRAND.resumePath}
              download
              data-intro="cta"
              onClick={() => onPlayClick()}
            >
              <span>{PORTFOLIO_COPY.hero.cta2}</span>
              <Download size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-bar" data-intro="proof">
            <div className="cell sheets">
              <span className="lbl">{PORTFOLIO_COPY.hero.metricLabel}</span>
              <output className="mono-big" id="sheets">
                {PORTFOLIO_COPY.hero.metricValue}
              </output>
            </div>

            <div className="cell reg">
              <label className="lbl" htmlFor="regRange">
                {PORTFOLIO_COPY.hero.regLabel}
              </label>
              <input
                id="regRange"
                type="range"
                min={-100}
                max={100}
                step={1}
                value={sliderVal}
                aria-describedby="regOut"
                onChange={onRangeChange}
              />
              <output className="reg-out" id="regOut" aria-live="off">
                {regText}
              </output>
            </div>

            <p className="cell hint" style={hintDone ? { opacity: 0.48 } : undefined}>
              {PORTFOLIO_COPY.hero.hint}
            </p>
            <p className="cell fig-cap">{PORTFOLIO_COPY.hero.fig}</p>
          </div>

          <div className="sticker" aria-hidden="true">
            <span>
              {PORTFOLIO_COPY.hero.stickerLines[0]}
              <br />
              {PORTFOLIO_COPY.hero.stickerLines[1]}
            </span>
          </div>
        </div>
      </div>

      <div ref={lensTagRef} className="lens-tag" id="lensTag" aria-hidden="true">
        <i />
        <span>{PORTFOLIO_COPY.hero.loupe}</span>
        <b id="lensMode">{lensLabel}</b>
      </div>

      <div className={`pass-tag${passInfo.visible ? " on" : ""}`} id="passTag" aria-hidden="true">
        <i />
        <span>
          Pass <b id="passN">{passInfo.count}</b> · re-inked
        </span>
      </div>
    </section>
  );
}
