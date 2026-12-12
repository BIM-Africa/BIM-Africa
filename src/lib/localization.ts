export const publicPagePairs = [
  { en: "/", fr: "/fr" },
  { en: "/About", fr: "/fr/a-propos" },
  { en: "/service", fr: "/fr/services" },
  { en: "/contactus", fr: "/fr/contact" },
  { en: "/WebsiteStrategy", fr: "/fr/creation-site-web" },
  { en: "/CyberSecurity", fr: "/fr/cybersecurite" },
  { en: "/DigitalSupport", fr: "/fr/accompagnement-numerique" },
  { en: "/CaseStudy1", fr: "/fr/projets/noumarmite" },
  { en: "/CaseStudy2", fr: "/fr/projets/mauritius-health-travel" },
  { en: "/CaseStudy3", fr: "/fr/projets/mauritius-travel-tour" },
  { en: "/PrivacyPolicy", fr: "/fr/politique-de-confidentialite" },
  { en: "/TermsofService", fr: "/fr/conditions-d-utilisation" },
] as const;

export function frenchPathForEnglish(path: string) {
  const clean = path === "/" ? "/" : path.replace(/\/$/, "");
  return publicPagePairs.find((pair) => pair.en.toLowerCase() === clean.toLowerCase())?.fr ?? "/fr";
}

export function englishPathForFrench(path: string) {
  const clean = path === "/fr" ? "/fr" : path.replace(/\/$/, "");
  return publicPagePairs.find((pair) => pair.fr === clean)?.en ?? "/";
}

export const frenchPages = publicPagePairs.map((pair) => pair.fr);

export function localizedAlternates(en: string, fr: string, locale: "en" | "fr" = "en") {
  return {
    canonical: locale === "fr" ? fr : en,
    languages: { en, fr, "x-default": en },
  };
}
