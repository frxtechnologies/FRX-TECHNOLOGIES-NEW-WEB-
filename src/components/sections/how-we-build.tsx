"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useMotion } from "@/lib/gsap";
import { STAGE_ART, STAGE_META } from "./how-we-build-art";
import "./how-we-build.css";

export type Principle = { title: string; body: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "How we build." — the process as an ordinary page you scroll through.
 *
 * Nothing is pinned, nothing hijacks or locks the scroll, and nothing needs a click: each stage is a normal
 * block of the page with its explanation and a drawing beside it. Scroll only does three light things:
 *   · a blue line down the middle fills in step with your position (one scrubbed transform);
 *   · each station lights up as the line reaches it;
 *   · each stage reveals once, and its drawing assembles itself (CSS, started by one attribute).
 * On wide screens the drawings also drift a few pixels against the text for depth; phones get a single
 * column with the line on the left and no drift.
 *
 * Without JavaScript, or with reduced motion, everything is simply visible and the line is full.
 * The principles are the same editable text as the About page (admin → Pages → About).
 */
export function HowWeBuild({ items }: { items: Principle[] }) {
  const root = useRef<HTMLElement>(null);

  useMotion(
    {
      all: () => {
        const el = root.current;
        if (!el) return;
        const list = el.querySelector<HTMLElement>(".fxhw-list");
        const fill = el.querySelector<HTMLElement>(".fxhw-fill");
        const steps = Array.from(el.querySelectorAll<HTMLElement>(".fxhw-step"));
        if (!list || !fill) return;
        el.dataset.armed = ""; // only now are un-revealed stages allowed to start hidden

        gsap.fromTo(
          fill,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.3 } },
        );

        steps.forEach((step) => {
          ScrollTrigger.create({ trigger: step, start: "top 78%", once: true, onEnter: () => step.setAttribute("data-in", "") });
          ScrollTrigger.create({
            trigger: step,
            start: "top 60%",
            onEnter: () => step.setAttribute("data-on", ""),
            onLeaveBack: () => step.removeAttribute("data-on"),
          });
        });

        return () => {
          delete el.dataset.armed;
          steps.forEach((s) => {
            s.removeAttribute("data-in");
            s.removeAttribute("data-on");
          });
        };
      },
      desktop: () => {
        root.current?.querySelectorAll<HTMLElement>(".fxhw-visual").forEach((v) => {
          gsap.fromTo(
            v,
            { y: 28 },
            { y: -28, ease: "none", scrollTrigger: { trigger: v.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 } },
          );
        });
      },
    },
    root,
    [items.length],
  );

  if (!items.length) return null;

  return (
    <section ref={root} className="fxhw" id="how-we-build" aria-labelledby="fxhw-title">
      <div className="fx-container">
        <header className="fxhw-head">
          <p className="fx-label fxhw-eyebrow">
            <span className="fxhw-tick" aria-hidden="true" />
            Our process
          </p>
          <h2 id="fxhw-title" className="fxhw-h fx-d1 fx-up" data-fx="reveal-lines">
            How we <span className="fxhw-blue">build.</span>
          </h2>
          <p className="fx-lead fxhw-lead" data-fx="fade-up">
            Five stages, from the first conversation to a system that keeps growing. Just scroll.
          </p>
        </header>

        <ol className="fxhw-list">
          <span className="fxhw-spine" aria-hidden="true">
            <span className="fxhw-fill" />
          </span>
          {items.map((p, i) => {
            const Art = STAGE_ART[i % STAGE_ART.length];
            const meta = STAGE_META[i % STAGE_META.length];
            return (
              <li key={p.title} className="fxhw-step">
                <span className="fxhw-node fx-tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="fxhw-copy">
                  <p className="fxhw-phase">
                    <span className="fx-tabular">{pad(i + 1)}</span> {meta.phase}
                  </p>
                  <h3 className="fxhw-title">{p.title}</h3>
                  {p.body ? <p className="fxhw-body">{p.body}</p> : null}
                  <ul className="fxhw-tags" aria-label={`${meta.phase}: focus`}>
                    {meta.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="fxhw-visual">
                  <div className="fxhw-frame">
                    <Art />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
