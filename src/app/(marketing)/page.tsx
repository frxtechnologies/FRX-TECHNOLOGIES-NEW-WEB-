import type { Metadata } from "next";
import { PageJsonLd } from "@/components/shared/page-jsonld";
import { FxHero } from "@/components/home/fx-hero";
import { FxMarquee } from "@/components/home/fx-marquee";
import { AboutPreview } from "@/components/sections/about-preview";
import { SelectedWork } from "@/components/sections/selected-work";
import { ServicesExplorer } from "@/components/sections/services-explorer";
import { HowWeBuild } from "@/components/sections/how-we-build";
import { ShowcaseSection } from "@/components/showcase/showcase-section";
import { AutomationGraphic } from "@/components/showcase/automation-graphic";
import { EcosystemGraphic } from "@/components/showcase/ecosystem-graphic";
import { InsightsGraphic } from "@/components/showcase/insights-graphic";
import { pairs } from "@/lib/content/parse";
import { Technologies } from "@/components/sections/technologies";
import { Testimonials, type TestimonialItem } from "@/components/sections/testimonials";
import { ReelSection } from "@/components/sections/reel-section";
import { SOCIAL } from "@/lib/site";
import { Faq } from "@/components/sections/faq";
import { LeaveReview } from "@/components/sections/leave-review";
import { ContactSection } from "@/components/sections/contact-section";
import { JsonLd } from "@/components/shared/json-ld";
import { mediaUrl } from "@/lib/content/media";
import {
  getAffiliations,
  getApprovedReviews,
  getFaqs,
  getFounders,
  getProjects,
  getServices,
  getSettings,
  getTechnologies,
  getTestimonials,
} from "@/lib/content/server";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * The homepage, in order:
 *   A hero · B statement strip · C about · D selected work · E services ·
 *   F technologies · G testimonials · H founders · I FAQ · J leave a review · K contact
 * (the footer and the floating WhatsApp button live in the marketing layout).
 *
 * Every section reads editable content (Supabase → admin) with in-code defaults,
 * and nothing is invented: the testimonials section appears only once real,
 * approved testimonials or reviews exist.
 */
export default async function HomePage() {
  const [settings, projects, services, techs, affiliations, faqs, testimonials, reviews, founders] =
    await Promise.all([
      getSettings(),
      getProjects(),
      getServices(),
      getTechnologies(),
      getAffiliations(),
      getFaqs(),
      getTestimonials(),
      getApprovedReviews(),
      getFounders(),
    ]);

  const quotes: TestimonialItem[] = [
    ...testimonials.map((t) => ({
      id: t.id,
      name: t.name,
      designation: t.designation,
      company: t.company,
      text: t.text,
      portrait: t.portrait,
    })),
    ...reviews.map((r) => ({
      id: r.id,
      name: r.name,
      designation: "",
      company: r.company,
      text: r.text,
      portrait: null,
      rating: r.rating,
    })),
  ];

  const hide = new Set(settings.layout.hidden.split(",").filter(Boolean));
  const show = (id: string) => !hide.has(id);

  const homeDescription = settings.hero.description.replace(/\*\*/g, "").replace(/\s*\n\s*/g, " ");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <FxHero
        content={settings.hero}
        images={{
          window: mediaUrl(settings.hero.imageWindow),
          bot: mediaUrl(settings.hero.imageBot),
          blocks: mediaUrl(settings.hero.imageBlocks),
        }}
      />
      <FxMarquee />
      {show("about") && <AboutPreview text={settings.about.preview} founders={founders} />}
      {show("services") && <ServicesExplorer services={services} />}
      {/* each graphic follows the content it illustrates: automation after the services, the architecture
          between the process and the tools, the dashboard after the work it would report on. They are tied to
          those sections, so hiding a section in the admin hides its graphic too. */}
      {show("services") && (
        <ShowcaseSection
          id="automation"
          eyebrow="Intelligent automation"
          title="Work that moves without being pushed."
          text="We connect the tools you already use, so information travels once, decisions that follow rules happen by themselves, and your team handles the ones that need a person."
          link={{ href: "/services/ai-automation", label: "Explore AI automation" }}
        >
          <AutomationGraphic />
        </ShowcaseSection>
      )}
      {show("story") && <HowWeBuild items={pairs(settings.about.values)} />}
      {show("technologies") && (
        <ShowcaseSection
          id="ecosystem"
          layout="split"
          eyebrow="Software ecosystems"
          title="One system, not a pile of apps."
          text="Websites, mobile apps and dashboards built on the same API, the same rules and the same data, so every part of the business sees the same picture."
          link={{ href: "/services/software-development", label: "Explore custom software" }}
        >
          <EcosystemGraphic />
        </ShowcaseSection>
      )}
      {show("technologies") && <Technologies items={techs} affiliations={affiliations} />}
      {show("testimonials") && <Testimonials items={quotes} />}
      {show("work") && <SelectedWork projects={projects} />}
      {show("work") && (
        <ShowcaseSection
          id="insights"
          layout="split"
          eyebrow="Business intelligence"
          title="See it early. Decide sooner."
          text="Your system already knows what is selling, what is slowing down and what is about to run out. We put that on one screen, in plain language."
          link={{ href: "/services/data-analytics-bi", label: "Explore data & analytics" }}
        >
          <InsightsGraphic />
        </ShowcaseSection>
      )}
      {show("reel") && <ReelSection
        url={settings.media.reelUrl}
        heading={settings.media.reelHeading}
        text={settings.media.reelText}
        profileUrl={settings.social.instagram || SOCIAL.instagram}
      />}
      {show("faq") && <Faq faqs={faqs} />}
      {show("review") && <LeaveReview />}
      {show("contact") && <ContactSection contact={settings.contact} />}
      <PageJsonLd path="" name="Home" description={homeDescription} />
      <JsonLd data={faqSchema} />
    </>
  );
}
