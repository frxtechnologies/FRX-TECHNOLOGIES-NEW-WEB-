import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageJsonLd } from "@/components/shared/page-jsonld";
import { JsonLd } from "@/components/shared/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { FOUNDER_PROFILES, SITE, SOCIAL } from "@/lib/site";
import { SERVICE_LABEL } from "@/lib/services";
import { getFounders, getServices, getSettings } from "@/lib/content/server";
import { pairs } from "@/lib/content/parse";
import "@/components/sections/profile.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return FOUNDER_PROFILES.map((f) => ({ founder: f.slug }));
}

const describe = (name: string, role: string) =>
  `${name} is ${role} of FRX Technologies, a software startup in ${SITE.city} building custom software, AI automation, websites and mobile apps.`;

export async function generateMetadata({ params }: PageProps<"/about/[founder]">): Promise<Metadata> {
  const { founder } = await params;
  const f = FOUNDER_PROFILES.find((x) => x.slug === founder);
  if (!f) return {};
  return pageMetadata({
    title: `${f.name}, ${f.role}`,
    description: describe(f.name, f.role),
    path: `/about/${f.slug}`,
  });
}

/**
 * A founder's own page. It states only what is known — name, role, the company they co-founded and what that
 * company does — so that someone searching the name finds a clear, accurate answer.
 */
export default async function FounderPage({ params }: PageProps<"/about/[founder]">) {
  const { founder } = await params;
  const f = FOUNDER_PROFILES.find((x) => x.slug === founder);
  if (!f) notFound();
  const partner = FOUNDER_PROFILES.find((x) => x.slug === f.partner)!;

  const [founders, services, settings] = await Promise.all([getFounders(), getServices(), getSettings()]);
  const photo = founders.find((x) => x.name.toLowerCase() === f.name.toLowerCase())?.imageUrl ?? null;
  const url = `${SITE.url}/about/${f.slug}`;
  const absolutePhoto = photo ? (photo.startsWith("http") ? photo : `${SITE.url}${photo}`) : undefined;

  return (
    <>
      <nav aria-label="Breadcrumb" className="fx-container fxsd-crumbs fx-label">
        <Link href="/">Home</Link> / <Link href="/about">About</Link> / <span aria-current="page">{f.name}</span>
      </nav>

      <section className="fxpf">
        <div className="fx-container fxpf-hero">
          <div className="fxpf-copy">
            <p className="fx-label fxpf-eyebrow">{f.role} · FRX Technologies</p>
            <h1 className="fxpf-name">{f.name}</h1>
            <p className="fxpf-lead">
              {f.name} is the {f.role.replace("&", "and")} of FRX Technologies, a software startup in {SITE.city}, {SITE.country}.
            </p>
            <p className="fxpf-text">
              {f.first} co-founded FRX in 2026 with{" "}
              <Link href={`/about/${partner.slug}`}>{partner.name}</Link>, {partner.role}. The company builds custom software, AI
              automation, websites and mobile apps around the way a business actually works.
            </p>
            <div className="fxpf-actions">
              <Link href="/contact" className="fx-btn fx-hover-shift">
                Start a project <span className="fx-shift" aria-hidden="true">→</span>
              </Link>
              <Link href="/about" className="fx-btn fx-btn--outline fx-hover-shift">
                About FRX <span className="fx-shift" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {photo ? (
            <div className="fxpf-photo">
              <Image src={photo} alt={`${f.name}, ${f.role} of FRX Technologies`} fill priority sizes="(max-width: 860px) 90vw, 34rem" />
            </div>
          ) : null}
        </div>
      </section>

      <section className="fxpf-band" aria-labelledby="fxpf-build">
        <div className="fx-container">
          <h2 id="fxpf-build" className="fxpf-h">
            What {f.first}&rsquo;s company builds
          </h2>
          <ul className="fxpf-services">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <b>{SERVICE_LABEL[s.slug]}</b>
                  <span>{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fxpf-band" aria-labelledby="fxpf-how">
        <div className="fx-container">
          <h2 id="fxpf-how" className="fxpf-h">
            How FRX works
          </h2>
          <ol className="fxpf-rules">
            {pairs(settings.about.values).map((v) => (
              <li key={v.title}>
                <b>{v.title}</b>
                <span>{v.body}</span>
              </li>
            ))}
          </ol>
          <p className="fxpf-more">
            Follow the company on{" "}
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>{" "}
            and{" "}
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            , or read about our work as a <Link href="/software-company-lahore">software company in Lahore</Link>.
          </p>
        </div>
      </section>

      <PageJsonLd path={`/about/${f.slug}`} name={f.name} description={describe(f.name, f.role)} trail={[{ name: "About", path: "/about" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url,
          mainEntity: {
            "@type": "Person",
            "@id": `${url}#person`,
            name: f.name,
            jobTitle: f.role,
            url,
            ...(absolutePhoto ? { image: absolutePhoto } : {}),
            description: describe(f.name, f.role),
            worksFor: { "@type": "Organization", "@id": `${SITE.url}#organization`, name: SITE.name, url: SITE.url },
            workLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: SITE.countryCode } },
          },
        }}
      />
    </>
  );
}
