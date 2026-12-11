"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SERVICE_LABEL, type Service } from "@/lib/services";
import { useArtLife } from "@/components/motion/use-art-life";
import { ServiceScene } from "./service-scene";
import { ServiceMini } from "./service-mini";
import "./service-scene.css";
import "./services-explorer.css";
import "./service-mini.css";

const TONES = ["tint", "ink", "blue", "paper"] as const;
export type ExplorerService = Service & { artUrl?: string | null };

/**
 * "What we make possible." — the services as an interactive explorer, not a scroll animation.
 *
 * A clear selector (a numbered list beside the stage on desktop, a swipeable row of pills on phones)
 * and one panel at a time: the service name, a one-line summary, what it covers, a link to its page,
 * and its existing illustration. Nothing waits on scroll, nothing is pinned, nothing is hidden behind a
 * transition: the text of the selected service is on screen immediately and every service's text is in
 * the page for search engines (inactive panels are only `hidden`).
 *
 * Every service has its own tiny visual: a miniature beside its name (animating while it is selected or
 * hovered), a pop-up preview card when a mouse rests on — or the keyboard focuses — a service that is not
 * already open, and a larger live miniature floating over the open service's scene. Touch screens get the
 * miniatures and the floating card; nothing depends on hover.
 *
 * Keyboard: the selector is a proper tablist (arrow keys / Home / End; the selected tab is the only tab
 * stop). Only the visible scene's artwork is animated, so choosing a service costs almost nothing.
 */
export function ServicesExplorer({ services }: { services: ExplorerService[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const root = useRef<HTMLElement>(null);
  // the pop-up preview: which service, and how far down the list it sits
  const [peek, setPeek] = useState<{ i: number; top: number } | null>(null);
  const showPeek = (i: number) => {
    const tab = tabs.current[i];
    if (tab) setPeek({ i, top: tab.offsetTop + tab.offsetHeight / 2 });
  };
  useArtLife(panel, [active]); // life loops (bobbing, blinking…) only for the scene on screen

  // the blue line draws itself once, the first time the section is on screen (one-shot, not scroll-scrubbed)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.dataset.in = "";
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // keep the chosen pill in view in the swipeable row (phones) — never scrolls the page itself
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const tab = tabs.current[active];
    const row = tab?.parentElement;
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  const choose = (i: number, focus = false) => {
    const n = (i + services.length) % services.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    // move relative to the tab that has focus (falls back to the selected one)
    const at = tabs.current.indexOf(document.activeElement as HTMLButtonElement);
    const from = at >= 0 ? at : active;
    if (k === "ArrowDown" || k === "ArrowRight") choose(from + 1, true);
    else if (k === "ArrowUp" || k === "ArrowLeft") choose(from - 1, true);
    else if (k === "Home") choose(0, true);
    else if (k === "End") choose(services.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <section ref={root} className="fxse" id="services" aria-labelledby="fxse-title">
      <div className="fx-container">
        <header className="fxse-head">
          <p className="fx-label fxse-eyebrow">Services</p>
          <h2 id="fxse-title" className="fxse-h fx-d1 fx-up" data-fx="reveal-lines">
            What we make <span className="fxse-blue">possible.</span>
          </h2>
          <p className="fx-lead fxse-lead">Pick a service to see what it covers.</p>
          {/* a blue line that draws itself beneath the heading and ends at the selector */}
          <svg className="fxse-line" viewBox="0 0 1000 44" aria-hidden="true" focusable="false">
            <path pathLength="1" d="M0 28C150 28 190 8 360 8S640 38 810 22 960 12 1000 22" />
            <circle cx="1000" cy="22" r="7" />
          </svg>
        </header>

        <div className="fxse-grid">
          <div className="fxse-rail" onPointerLeave={() => setPeek(null)}>
          <div className="fxse-tabs" role="tablist" aria-label="Services" onKeyDown={onKey} style={{ "--p": (active + 1) / services.length } as React.CSSProperties}>
            {services.map((s, i) => (
              <button
                key={s.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`fxse-tab-${s.slug}`}
                aria-selected={active === i}
                aria-controls={`fxse-panel-${s.slug}`}
                tabIndex={active === i ? 0 : -1}
                data-on={active === i}
                data-peek={peek?.i === i}
                className="fxse-tab"
                onClick={() => {
                  setPeek(null);
                  choose(i);
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && showPeek(i)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && showPeek(i)}
                onBlur={() => setPeek(null)}
                // a mouse press selects immediately (a click can be lost if the page is still gliding); touch uses click
                onPointerDown={(e) => e.pointerType === "mouse" && choose(i)}
              >
                <span className={`fxse-mini ${active === i || peek?.i === i ? "smini-live" : ""}`} aria-hidden="true">
                  <ServiceMini slug={s.slug} />
                </span>
                <span className="fxse-n fx-tabular">{s.index}</span>
                <span className="fxse-t">{SERVICE_LABEL[s.slug]}</span>
                <span className="fxse-arr" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>

            {/* the pop-up preview (mouse / keyboard on wide screens). Decorative: everything in it is also in the panel. */}
            {peek && peek.i !== active && services[peek.i] && (
              <div className="fxse-peek" style={{ top: peek.top }} aria-hidden="true" key={peek.i}>
                <span className="fxse-peek-art smini-live">
                  <ServiceMini slug={services[peek.i].slug} />
                </span>
                <span className="fxse-peek-tag">{services[peek.i].tagline}</span>
                <span className="fxse-peek-chips">
                  {services[peek.i].capabilities.slice(0, 2).map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </span>
              </div>
            )}
          </div>

          <div className="fxse-stage">
            {services.map((s, i) => (
              <div
                key={s.slug}
                ref={active === i ? panel : undefined}
                role="tabpanel"
                id={`fxse-panel-${s.slug}`}
                aria-labelledby={`fxse-tab-${s.slug}`}
                hidden={active !== i}
                className="fxse-panel"
              >
                <div className="fxse-visual">
                  <div className="fxsp-scene" data-tone={TONES[i % TONES.length]}>
                    <ServiceScene slug={s.slug} art={s.art} artUrl={s.artUrl} />
                  </div>
                  {/* the same miniature, large and alive, floating over the corner of the scene */}
                  <div className={`fxse-float ${active === i ? "smini-live" : ""}`} aria-hidden="true">
                    <ServiceMini slug={s.slug} />
                  </div>
                </div>

                <div className="fxse-copy">
                  <p className="fxse-kicker fx-label">{s.index} — Service</p>
                  <h3 className="fxse-title">{SERVICE_LABEL[s.slug]}</h3>
                  <p className="fxse-tag">{s.tagline}</p>
                  <p className="fxse-sum">{s.summary}</p>
                  <ul className="fxse-caps" aria-label={`${s.name}: what it covers`}>
                    {s.capabilities.slice(0, 6).map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="fx-btn fx-btn--ink fx-hover-shift fxse-cta">
                    Explore {s.name} <span className="fx-shift" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fxse-foot">
          <Link href="/services" className="fx-btn fx-btn--outline fx-hover-shift">
            All services <span className="fx-shift" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
