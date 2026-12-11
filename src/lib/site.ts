export const SITE = {
  name: "FRX Technologies",
  shortName: "FRX",
  // The canonical host. Vercel redirects the bare domain to www, so www is the address search engines should index.
  url: "https://www.frxtechnologies.com",
  title: "FRX Technologies | Software Company in Lahore: AI & Custom Software",
  description:
    "FRX Technologies is a software startup in Lahore building custom software, AI automation, websites and mobile apps that help businesses run better and grow.",
  city: "Lahore",
  country: "Pakistan",
  countryCode: "PK",
  philosophy: "Build. Automate. Scale.",
  statement: "Building the technology behind modern businesses.",
} as const;

export const SOCIAL = {
  instagram: "https://www.instagram.com/frx.technologies/",
  linkedin: "https://www.linkedin.com/company/frx-technologies",
} as const;

/**
 * `image: null` means the portrait has not been supplied yet. The founders
 * section then renders a branded monogram panel of identical size and weight,
 * so the pair stays balanced.
 *
 * Declaring absence explicitly — rather than pointing at a path that 404s — is
 * what keeps the image optimizer from erroring on every render. Drop the file
 * in and set the path here; nothing else changes.
 */
export const FOUNDERS: {
  name: string;
  role: string;
  image: string | null;
}[] = [
  {
    name: "Feroze Mohiuddin",
    role: "Founder & CEO",
    image: "/images/founders/feroze-mohiuddin.png",
  },
  {
    name: "Raaef Usman",
    role: "Co-Founder & Director",
    image: null,
  },
];

/** The founders' public profile pages (/about/<slug>). Names and roles only: nothing biographical is invented. */
export const FOUNDER_PROFILES = [
  { slug: "feroze-mohiuddin", name: "Feroze Mohiuddin", first: "Feroze", role: "Founder & CEO", partner: "raaef-usman" },
  { slug: "raaef-usman", name: "Raaef Usman", first: "Raaef", role: "Co-Founder & Director", partner: "feroze-mohiuddin" },
] as const;

export const founderSlug = (name: string) =>
  FOUNDER_PROFILES.find((f) => f.name.toLowerCase() === name.trim().toLowerCase())?.slug ?? null;

/** Only values that are true of FRX today. No invented client or revenue counts. */
export const CAPABILITY_STATS = [
  { value: 7, suffix: "", label: "Core service capabilities" },
  { value: 25, suffix: "+", label: "Technologies & platforms" },
  { value: 2, suffix: "", label: "Founders" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
