"use client";

import { Menu, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/portfolio";
import { SoundControl } from "./SoundControl";

export function PortfolioHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const links = ["#top", ...navigation.map(({ href }) => href)];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActive(`#${visible.target.id}`);
    }, { rootMargin: "-23% 0px -69% 0px" });
    links.forEach((link) => {
      const section = document.querySelector(link);
      if (section) observer.observe(section);
    });

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.setAttribute("data-revealed", "");
        reveal.unobserve(target);
      });
    }, { threshold: .15 });
    document.querySelectorAll("[data-reveal]").forEach((target) => reveal.observe(target));

    function closeOutside(event: PointerEvent) {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      observer.disconnect();
      reveal.disconnect();
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim());
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch {
      // The selected theme still applies for this visit.
    }
  }

  return (
    <header className="site-header">
      <div className="wrap header-layout">
        <a className="wordmark" href="#top">
          <strong>SWAPNONEEL<span>.</span></strong>
          <small>Independent developer</small>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} aria-current={active === href ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
            <Sun className="theme-sun" size={18} aria-hidden="true" />
            <Moon className="theme-moon" size={18} aria-hidden="true" />
          </button>
          <SoundControl />
          <a className="header-contact button secondary" href="#contact">Let&apos;s talk</a>
          <details
            className="mobile-menu"
            ref={menu}
            onKeyDown={(event) => {
              if (event.key === "Escape" && menu.current?.open) {
                menu.current.open = false;
                menu.current.querySelector("summary")?.focus();
              }
            }}
          >
            <summary className="icon-button" aria-label="Navigation menu"><Menu size={21} aria-hidden="true" /></summary>
            <nav className="mobile-menu-links" aria-label="Mobile navigation">
              {navigation.map(({ href, label }) => (
                <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={() => {
                  if (menu.current) menu.current.open = false;
                  document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true });
                }}>{label}</a>
              ))}
            </nav>
          </details>
        </div>
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  );
}
