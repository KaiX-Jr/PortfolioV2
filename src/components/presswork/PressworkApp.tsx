"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_BRAND, PORTFOLIO_COPY } from "@/lib/presswork";
import { playNote } from "@/lib/interaction-audio";
import { PressworkHeader } from "./PressworkHeader";
import { PressworkHero } from "./PressworkHero";
import { ShopSection } from "./ShopSection";
import { QuoteSection } from "./QuoteSection";
import { StudioSection } from "./StudioSection";
import { NewsletterSection } from "./NewsletterSection";

function subscribePrefs(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener("presswork-prefs", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("presswork-prefs", cb);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  try {
    return localStorage.getItem("presswork_theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getSoundSnapshot(): boolean {
  try {
    return localStorage.getItem("presswork_sound") === "on";
  } catch {
    return false;
  }
}

export function PressworkApp({
  approach,
  stack,
  faq,
}: {
  approach: ReactNode;
  stack: ReactNode;
  faq: ReactNode;
}) {
  const [activeSection, setActiveSection] = useState("top");
  const [marqueePaused, setMarqueePaused] = useState(false);

  const theme = useSyncExternalStore(subscribePrefs, getThemeSnapshot, () => "light" as const);
  const soundEnabled = useSyncExternalStore(subscribePrefs, getSoundSnapshot, () => false);

  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const playClick = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtor();
        gainRef.current = audioCtxRef.current.createGain();
        gainRef.current.gain.value = 0.7;
        gainRef.current.connect(audioCtxRef.current.destination);
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (gainRef.current) {
        playNote(audioCtxRef.current, gainRef.current);
      }
    } catch {}
  }, [soundEnabled]);

  const toggleTheme = useCallback(() => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("presswork_theme", next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", next === "dark" ? "#1A1A22" : "#EFE6D6");
      }
    } catch {}
    window.dispatchEvent(new Event("presswork-prefs"));
  }, [theme]);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    try {
      localStorage.setItem("presswork_sound", next ? "on" : "off");
    } catch {}
    window.dispatchEvent(new Event("presswork-prefs"));
  }, [soundEnabled]);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal=""]');
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.setAttribute("data-reveal", "in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = ["projects", "approach", "stack", "about", "experience", "resume", "contact", "faq"];
    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const marq = marqueeRef.current;
    if (!marq) return;
    const io = new IntersectionObserver((entries) => {
      setMarqueePaused(!(entries[0]?.isIntersecting ?? true));
    });
    io.observe(marq);
    return () => io.disconnect();
  }, []);

  const scrollToAnchor = useCallback((href: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }, []);

  return (
    <>
      <svg className="defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="inkbleed" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".045 .09" numOctaves="2" seed="7" result="n">
            <animate
              attributeName="baseFrequency"
              dur=".9s"
              values=".045 .09;.06 .11;.04 .08;.045 .09"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <a
        className="skip"
        href="#projects"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("projects")?.focus({ preventScroll: true });
          scrollToAnchor("#projects");
        }}
      >
        {PORTFOLIO_COPY.skip}
      </a>

      <PressworkHeader
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => {
          playClick();
          toggleTheme();
        }}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onNavClick={(href) => {
          playClick();
          scrollToAnchor(href);
        }}
      />

      <main id="main">
        <PressworkHero theme={theme} onPlayClick={playClick} onAnchor={scrollToAnchor} />

        <div ref={marqueeRef} className={`marquee${marqueePaused ? " paused" : ""}`} aria-hidden="true">
          <div className="marquee-track">
            {[...PORTFOLIO_COPY.marquee, ...PORTFOLIO_COPY.marquee].map((item, idx) => (
              <span key={`${item}-${idx}`}>{item}</span>
            ))}
          </div>
        </div>

        <ShopSection onPlayClick={playClick} />

        {approach}

        {stack}

        <StudioSection onPlayClick={playClick} />

        <QuoteSection onPlayClick={playClick} />

        {faq}

        <NewsletterSection onPlayClick={playClick} />
      </main>

      <footer className="foot">
        <div className="container foot-in">
          <p className="wordmark mis" aria-hidden="true">
            <span>{PORTFOLIO_BRAND.wordmark}</span>
          </p>
          <p className="foot-blurb">{PORTFOLIO_COPY.footer.blurb}</p>
          <div className="foot-cols" id="footCols">
            <div>
              <h3>Explore</h3>
              <ul>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToAnchor("#projects");
                    }}
                  >
                    Selected work
                  </a>
                </li>
                <li>
                  <a
                    href="#stack"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToAnchor("#stack");
                    }}
                  >
                    Capabilities
                  </a>
                </li>
                <li>
                  <a
                    href="#resume"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToAnchor("#resume");
                    }}
                  >
                    Résumé
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3>Elsewhere</h3>
              <ul>
                {PORTFOLIO_COPY.footer.socials.map((soc) => (
                  <li key={soc.label}>
                    <a href={soc.href} target="_blank" rel="noreferrer">
                      {soc.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${PORTFOLIO_BRAND.email}`}>
                    Email <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3>Top</h3>
              <ul>
                <li>
                  <a
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToAnchor("#top");
                    }}
                  >
                    Back to top <ArrowUp size={14} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p className="legal">{PORTFOLIO_COPY.footer.legal}</p>
        </div>
      </footer>

      <div className="paper-grain" aria-hidden="true" />
    </>
  );
}
