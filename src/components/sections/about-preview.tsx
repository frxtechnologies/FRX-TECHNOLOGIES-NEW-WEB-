import Image from "next/image";
import Link from "next/link";
import { ScrollWords } from "@/components/motion/scroll-words";
import { Squiggle } from "@/components/art/characters";
import { FxFlow } from "@/components/art/flow";
import { founderSlug } from "@/lib/site";
import type { PublicFounder } from "@/lib/content/types";
import "./about-preview.css";

/** How FRX approaches a project. Short, plain restatements of the principles on the About page. */
const APPROACH = [
  { title: "Understand first", body: "We map the work as it really happens before proposing anything." },
  { title: "Solve the real problem", body: "Features earn their place by removing friction you actually feel." },
  { title: "Build to grow", body: "What ships today should not have to be thrown away tomorrow." },
] as const;

const initials = (n: string) =>
  n
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

/**
 * "A bit about us" — why FRX exists and how it works, plus the people behind it. Deliberately says
 * something different from the hero (which says what FRX builds). The copy is editable
 * (admin → Pages → About, "Homepage preview"): its first line is the headline statement, the rest the body.
 */
export function AboutPreview({ text, founders }: { text: string; founders: PublicFounder[] }) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const [statement, ...body] = lines.length > 1 ? lines : [lines[0] ?? ""];

  return (
    <section className="fxa" data-glow id="about-preview" aria-labelledby="fxa-title">
      <div className="fx-container fxa-wrap">
        <div className="fxa-head">
          <p className="fx-label fxa-eyebrow">
            <span className="fxa-tick" aria-hidden="true" />
            Who we are
          </p>
          <h2 id="fxa-title" className="fxa-title fx-d1 fx-up" data-fx="reveal-lines">
            A bit about us
          </h2>
          <Squiggle className="fxa-squig" />
        </div>

        <div className="fxa-cols">
          <div className="fxa-main">
            <ScrollWords as="p" className="fxa-statement" text={statement} />
            {body.map((p, i) => (
              <p key={i} className="fxa-body" data-fx="fade-up">
                {p}
              </p>
            ))}

            <ol className="fxa-approach" data-fx="fade-up">
              {APPROACH.map((a, i) => (
                <li key={a.title}>
                  <span className="fxa-approach-n fx-tabular" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <b>{a.title}</b>
                  <span>{a.body}</span>
                </li>
              ))}
            </ol>

            {/* an editorial "continue reading" link rather than another button */}
            <Link href="/about" className="fxa-more">
              <span className="fxa-more-text">
                <span className="fxa-more-kicker">The full story</span>
                <span className="fxa-more-title">View full about us</span>
              </span>
              <span className="fxa-more-orb" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="fxa-side">
            {founders.length > 0 && (
              <div className="fxa-people" data-fx="fade-up">
                <h3 className="fxa-people-h">The people behind FRX</h3>
                <ul>
                  {founders.map((f) => {
                    const slug = founderSlug(f.name);
                    const inner = (
                      <>
                        <span className="fxa-face">
                          {f.imageUrl ? (
                            <Image src={f.imageUrl} alt={`${f.name}, ${f.role} of FRX Technologies`} fill sizes="96px" />
                          ) : (
                            <span aria-hidden="true">{initials(f.name)}</span>
                          )}
                        </span>
                        <span className="fxa-who">
                          <b>{f.name}</b>
                          <small>{f.role}</small>
                        </span>
                      </>
                    );
                    return (
                      <li key={f.name}>
                        {slug ? (
                          <Link href={`/about/${slug}`} className="fxa-person">
                            {inner}
                            <span className="fxa-person-go" aria-hidden="true">
                              →
                            </span>
                          </Link>
                        ) : (
                          <span className="fxa-person">{inner}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {/* a small supporting illustration: requests in, an intelligent core, a clear result out */}
            <div className="fxa-flowwrap" aria-hidden="true">
              <FxFlow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
