"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import "./testimonials.css";

export type TestimonialItem = {
  id: string;
  name: string;
  designation: string;
  company: string;
  text: string;
  portrait: string | null;
  rating?: number;
};

const initials = (n: string) =>
  n
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/**
 * The line shown on the front of a card: whole sentences up to about 150 characters, so it always reads as a
 * complete thought. `whole` says whether that is already the entire review.
 */
function excerpt(text: string): { short: string; whole: boolean } {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= 170) return { short: flat, whole: true };
  const sentences = flat.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).length > 160) break;
    out += s;
  }
  if (out.trim().length < 40) out = flat.slice(0, 140).replace(/\s+\S*$/, "") + "…";
  return { short: out.trim(), whole: false };
}

/** Longer reviews are set a step smaller, so cards stay a similar size without ever cutting text off. */
const sizeFor = (len: number) => (len > 380 ? "s" : len > 230 ? "m" : "l");

function Stars({ n }: { n: number }) {
  return (
    <span className="fxq-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {"★★★★★".slice(0, n)}
    </span>
  );
}

/**
 * "Apparently, they like us." — a deck of review cards.
 *
 * The front of the top card carries the rating, the headline sentence(s) and who said it; turning it over
 * (click or tap anywhere on it, or its button) shows the whole review, line breaks and all. Arrows, the dots,
 * the ← → keys and a swipe move between reviews.
 *
 * Nothing is ever clipped: both faces share one grid cell, so a card is as tall as its longer face, and all
 * cards share the deck's cell, so the deck is as tall as the longest review and nothing jumps when you move
 * between them. The hidden face is `inert` and invisible, so the two never bleed through each other.
 *
 * Content is admin-managed (Testimonials + approved Reviews). With nothing published the section shows an
 * honest empty state.
 */
export function Testimonials({ items }: { items: TestimonialItem[] }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const deck = useRef<HTMLDivElement>(null);
  const n = items.length;

  const show = (next: number) => {
    setFlipped(false);
    setI((next + n) % n);
  };

  const flip = (toBack: boolean, moveFocus = false) => {
    setFlipped(toBack);
    if (moveFocus) {
      // hand focus to the matching button on the face that is now showing
      requestAnimationFrame(() =>
        deck.current?.querySelector<HTMLButtonElement>(`.fxq-card[data-pos="0"] .${toBack ? "fxq-back" : "fxq-front"} .fxq-turn`)?.focus({ preventScroll: true }),
      );
    }
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") show(i + 1);
    else if (e.key === "ArrowLeft") show(i - 1);
    else return;
    e.preventDefault();
  };

  const onCardClick = (e: MouseEvent) => {
    if (swiped.current) return;
    if ((e.target as Element).closest("button, a")) return;
    if (window.getSelection()?.toString()) return; // someone is selecting the words, not turning the card
    flip(!flipped);
  };

  const onTouchStart = (e: TouchEvent) => {
    swiped.current = false;
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const from = touch.current;
    touch.current = null;
    if (!from || n < 2) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swiped.current = true;
      show(i + (dx < 0 ? 1 : -1));
    }
  };

  if (!n) {
    return (
      <section className="fxq fxq--empty" id="testimonials" aria-labelledby="fxq-title">
        <div className="fx-container fxq-wrap">
          <h2 id="fxq-title" className="fxq-h fx-d1 fx-up" data-fx="reveal-lines">
            Apparently, they like us.
          </h2>
          <div className="fxq-empty-copy">
            <p className="fx-lead">
              FRX Technologies launched in 2026, so there are no client testimonials to show yet — and we won&apos;t make any up.
              When real feedback arrives and is approved, it will appear here.
            </p>
            <Link href="#review" className="fx-btn fx-hover-shift">
              Leave the first review <span className="fx-shift" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="fxq" id="testimonials" aria-labelledby="fxq-title" onKeyDown={onKey}>
      <div className="fx-container fxq-wrap">
        <div className="fxq-side">
          <h2 id="fxq-title" className="fxq-h fx-d1 fx-up" data-fx="reveal-lines">
            Apparently, they like us.
          </h2>
          {n > 1 && (
            <div className="fxq-nav">
              <button type="button" className="fxq-btn" onClick={() => show(i - 1)} aria-label="Previous review">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 12H5M11 6l-6 6 6 6" />
                </svg>
              </button>
              <span className="fx-label fx-tabular fxq-count" aria-live="polite">
                {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              <button type="button" className="fxq-btn" onClick={() => show(i + 1)} aria-label="Next review">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          )}
          {n > 1 && (
            <div className="fxq-dots">
              {items.map((t, k) => (
                <button key={t.id} type="button" className="fxq-dot" aria-label={`Review from ${t.name}`} aria-current={k === i} onClick={() => show(k)} />
              ))}
            </div>
          )}
          <p className="fx-small fx-muted fxq-hint">Tap a card to turn it over and read the whole review.</p>
        </div>

        <div className="fxq-deck" ref={deck} role="group" aria-roledescription="carousel" aria-label="Client reviews" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {items.map((t, k) => {
            const pos = (k - i + n) % n;
            const front = pos === 0;
            const turned = front && flipped;
            const ex = excerpt(t.text);
            const role = [t.designation, t.company].filter(Boolean).join(" · ");
            const who = (
              <span className="fxq-who">
                <span className="fxq-avatar">
                  {t.portrait ? <Image src={t.portrait} alt="" width={112} height={112} /> : <span aria-hidden="true">{initials(t.name)}</span>}
                </span>
                <span>
                  <b>{t.name}</b>
                  {role ? <small>{role}</small> : null}
                </span>
              </span>
            );
            return (
              <article
                key={t.id}
                className="fxq-card"
                data-pos={pos < 3 ? pos : "rest"}
                data-flipped={turned}
                aria-hidden={!front}
                inert={!front}
                aria-label={`Review from ${t.name}`}
                onClick={front ? onCardClick : undefined}
              >
                <div className="fxq-inner">
                  <div className="fxq-face fxq-front" inert={turned}>
                    {t.rating ? <Stars n={t.rating} /> : <span className="fxq-quote-mark" aria-hidden="true">“</span>}
                    <blockquote className="fxq-lead-quote">{ex.short}</blockquote>
                    <div className="fxq-foot">
                      {who}
                      <button type="button" className="fxq-turn" onClick={() => flip(true, true)}>
                        {ex.whole ? "Turn over" : "Read full review"} <span aria-hidden="true">↻</span>
                      </button>
                    </div>
                  </div>

                  <div className="fxq-face fxq-back" inert={!turned}>
                    {t.rating ? <Stars n={t.rating} /> : <span aria-hidden="true" />}
                    <blockquote className="fxq-full" data-size={sizeFor(t.text.length)}>
                      {t.text}
                    </blockquote>
                    <div className="fxq-foot">
                      {who}
                      <button type="button" className="fxq-turn" onClick={() => flip(false, true)}>
                        Back <span aria-hidden="true">↺</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* every review in full, as plain text, for screen readers and search engines */}
      <ul className="sr-only" aria-label="All reviews">
        {items.map((t) => (
          <li key={t.id}>
            {t.name}
            {t.company ? `, ${t.company}` : ""}: {t.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
