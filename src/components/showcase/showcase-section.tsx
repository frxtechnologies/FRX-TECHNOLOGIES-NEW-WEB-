"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import "./showcase.css";

/**
 * The frame shared by the three showcase graphics: a short heading and explanation, then the graphic.
 * The graphic assembles once when it first scrolls into view (`data-in`, set by one IntersectionObserver);
 * its ongoing motion is paused by the off-screen pause provider whenever it is far from the viewport.
 * Without JavaScript, or with reduced motion, it is simply shown complete.
 */
export function ShowcaseSection({
  id,
  eyebrow,
  title,
  text,
  link,
  layout = "stacked",
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  text: string;
  link?: { href: string; label: string };
  layout?: "stacked" | "split";
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.dataset.in = "";
      return;
    }
    el.dataset.armed = "";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="fxsh" data-layout={layout} id={id} aria-labelledby={`${id}-title`}>
      <div className="fx-container fxsh-wrap">
        <header className="fxsh-head">
          <p className="fx-label fxsh-eyebrow">
            <span className="fxsh-tick" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="fxsh-h">
            {title}
          </h2>
          <p className="fxsh-text">{text}</p>
          {link ? (
            <Link href={link.href} className="fxsh-link">
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </header>
        <div className="fxsh-body">{children}</div>
      </div>
    </section>
  );
}
