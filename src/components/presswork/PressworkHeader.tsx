"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { PORTFOLIO_BRAND, PORTFOLIO_COPY } from "@/lib/presswork";

interface PressworkHeaderProps {
  activeSection: string;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavClick: (href: string) => void;
}

export function PressworkHeader({
  activeSection,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onNavClick,
}: PressworkHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menuOpen]);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavClick(href);
  };

  return (
    <header className="nav" data-intro="nav">
      <nav ref={navRef} className="nav-in" aria-label="Main">
        <a
          className="logo mis"
          href="#top"
          aria-label={`${PORTFOLIO_BRAND.name}, home`}
          onClick={(e) => handleAnchor(e, "#top")}
        >
          <span>{PORTFOLIO_BRAND.wordmark}</span>
        </a>

        <ul className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
          {PORTFOLIO_COPY.nav.links.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleAnchor(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-end">
          <a
            className="btn ghost small nav-quote"
            href="#contact"
            onClick={(e) => handleAnchor(e, "#contact")}
          >
            <span>{PORTFOLIO_COPY.nav.cta}</span>
          </a>

          <button
            type="button"
            className="icon-ctl"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to cream paper theme" : "Switch to dark ink theme"}
            aria-pressed={theme === "dark"}
            title={theme === "dark" ? "Cream paper theme" : "Dark ink theme"}
          >
            {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="icon-ctl"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute press click audio" : "Enable press click audio"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "Sound on" : "Sound off"}
          >
            {soundEnabled ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
          </button>

          <button
            ref={menuBtnRef}
            className="menu-btn"
            id="menuBtn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i />
            <i />
          </button>
        </div>
      </nav>
    </header>
  );
}
