import Link from "next/link";

import { PageJsonLd } from "@/components/shared/page-jsonld";
import { JsonLd } from "@/components/shared/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { FOUNDER_PROFILES, SITE } from "@/lib/site";
import { SERVICE_LABEL } from "@/lib/services";
import { getApprovedReviews, getProjects, getServices, getSettings } from "@/lib/content/server";
import { pairs } from "@/lib/content/parse";
import "@/components/sections/profile.css";

const PATH = "/software-company-lahore";
const DESCRIPTION =
  "FRX Technologies is a software startup in Lahore building custom software, AI automation, websites, mobile apps and CRM systems for growing businesses.";

export const metadata = pageMetadata({
  title: "Software Company in Lahore: A Software Startup for Growing Businesses",
  description: DESCRIPTION,
  path: PATH,
});

const FAQS = [
  {
    q: "Is FRX Technologies a software company in Lahore?",
    a: "Yes. FRX Technologies is a software startup in Lahore, Pakistan, founded in 2026 by Feroze Mohiuddin and Raaef Usman.",
  },
  {
    q: "What does this Lahore software startup build?",
    a: "Custom software, web applications and SaaS platforms, websites and online stores, mobile apps, CRM and business systems, AI automation, AI chatbots and assistants, UI/UX design, and data dashboards.",
  },
  {
    q: "How do I start a project?",
    a: "Send the contact form or message us on WhatsApp. Tell us what you want to build and the problem behind it, and we will reply to talk through the scope and the next step.",
  },
  {
    q: "Can businesses outside Lahore work with you?",
    a: "Yes. You can reach us by email, phone or WhatsApp from anywhere.",
  },
];

/**
 * The page for people looking for a software company or startup in Lahore. Everything on it is real: the
 * service catalogue, the published projects and the approved client reviews.
 */
export default async function LahorePage() {
  const [settings, services, projects, reviews] = await Promise.all([getSettings(), getServices(), getProjects(), getApprovedReviews()]);
  const { contact } = settings;
  const whatsapp = `https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`;

  return (
    <>
      <nav aria-label="Breadcrumb" className="fx-container fxsd-crumbs fx-label">
        <Link href="/">Home</Link> / <span aria-current="page">Software company in Lahore</span>
      </nav>

      <section className="fxpf">
        <div className="fx-container fxpf-solo">
          <p className="fx-label fxpf-eyebrow">FRX Technologies · Lahore, Pakistan</p>
          <h1 className="fxpf-name fxpf-name--long">A software startup in Lahore that builds around your business.</h1>
          <p className="fxpf-lead">
            FRX Technologies is a software company in Lahore. We build custom software, AI automation, websites and mobile apps for
            businesses that have outgrown spreadsheets, manual work and tools that never quite fit.
          </p>
          <div className="fxpf-actions">
            <Link href="/contact" className="fx-btn fx-hover-shift">
              Start a project <span className="fx-shift" aria-hidden="true">→</span>
            </Link>
            <a href={whatsapp} className="fx-btn fx-btn--outline fx-hover-shift" target="_blank" rel="noopener noreferrer">
              WhatsApp {contact.whatsappDisplay} <span className="fx-shift" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="fxpf-band" aria-labelledby="lh-services">
        <div className="fx-container">
          <h2 id="lh-services" className="fxpf-h">
            Software services in Lahore
          </h2>
          <ul className="fxpf-services">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <b>{SERVICE_LABEL[s.slug]}</b>
                  <span>{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fxpf-band" aria-labelledby="lh-how">
        <div className="fx-container">
          <h2 id="lh-how" className="fxpf-h">
            How we work
          </h2>
          <ol className="fxpf-rules">
            {pairs(settings.about.values).map((v) => (
              <li key={v.title}>
                <b>{v.title}</b>
                <span>{v.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="fxpf-band" aria-labelledby="lh-work">
          <div className="fx-container">
            <h2 id="lh-work" className="fxpf-h">
              Selected projects
            </h2>
            <ul className="fxpf-chips">
              {projects.map((p) => (
                <li key={p.id}>
                  <Link href="/work">
                    <b>{p.title}</b>
                    {p.category ? <span>{p.category}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="fxpf-band" aria-labelledby="lh-reviews">
          <div className="fx-container">
            <h2 id="lh-reviews" className="fxpf-h">
              What clients say
            </h2>
            <div className="fxpf-reviews">
              {reviews.slice(0, 4).map((r) => (
                <figure key={r.id}>
                  <blockquote>{r.text}</blockquote>
                  <figcaption>
                    <b>{r.name}</b>
                    {r.company ? <span>{r.company}</span> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="fxpf-band" aria-labelledby="lh-faq">
        <div className="fx-container">
          <h2 id="lh-faq" className="fxpf-h">
            Common questions
          </h2>
          <dl className="fxpf-faq">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="fxpf-more">
            Meet the founders:{" "}
            {FOUNDER_PROFILES.map((f, i) => (
              <span key={f.slug}>
                {i ? " and " : ""}
                <Link href={`/about/${f.slug}`}>{f.name}</Link>, {f.role}
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <PageJsonLd path={PATH} name="Software Company in Lahore" description={DESCRIPTION} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: SITE.name,
          url: `${SITE.url}${PATH}`,
          image: `${SITE.url}/brand/frx-share.jpg`,
          description: DESCRIPTION,
          email: contact.email,
          telephone: contact.phone,
          address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: SITE.countryCode },
          areaServed: [{ "@type": "City", name: SITE.city }, { "@type": "Country", name: SITE.country }],
          parentOrganization: { "@type": "Organization", "@id": `${SITE.url}#organization`, name: SITE.name },
        }}
      />
    </>
  );
}
