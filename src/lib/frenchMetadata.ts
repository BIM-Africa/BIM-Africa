import type { Metadata } from "next";
import { publicPagePairs } from "@/lib/localization";

const pages: Record<string, { title: string; description: string; keywords?: string[] }> = {
  home: {
    title: "Création de sites web à Maurice | BIM Africa",
    description: "Agence web à Maurice pour la création de sites professionnels et e-commerce, la cybersécurité et la maintenance de sites web.",
    keywords: ["création site web Maurice", "création site internet Île Maurice", "agence web Maurice", "développement web Maurice", "création site e-commerce Maurice", "maintenance site web Maurice", "sécurité site internet Maurice"],
  },
  "a-propos": { title: "À propos de BIM Africa | Services numériques à Maurice", description: "Découvrez BIM Africa, société mauricienne spécialisée dans la création de sites web, la cybersécurité et l’assistance numérique.", keywords: ["BIM Africa", "agence web Maurice", "entreprise numérique Maurice", "création de site web Maurice", "cybersécurité Maurice"] },
  services: { title: "Création web, cybersécurité et assistance à Maurice | BIM Africa", description: "Découvrez les services numériques de BIM Africa pour les entreprises à Maurice : création web, sécurité de sites et assistance numérique.", keywords: ["services informatiques pour entreprises", "agence web Maurice", "cybersécurité entreprise Maurice", "assistance numérique Maurice"] },
  contact: { title: "Contactez BIM Africa | Agence web à Maurice", description: "Parlez à BIM Africa de votre projet de site web, de cybersécurité ou d’assistance numérique à Maurice.", keywords: ["contacter agence web Maurice", "devis site internet Maurice", "services numériques Maurice"] },
  "creation-site-web": { title: "Création de site web à Maurice | BIM Africa", description: "Conception et développement de sites web professionnels, boutiques en ligne, refonte et maintenance pour les entreprises à Maurice.", keywords: ["création site web Maurice", "développement web Maurice", "création site e-commerce Maurice", "boutique en ligne Maurice", "maintenance site web Maurice"] },
  cybersecurite: { title: "Cybersécurité et sécurité de site web à Maurice | BIM Africa", description: "Évaluation de sécurité, détection de logiciels malveillants et accompagnement pour renforcer la sécurité de votre site web.", keywords: ["sécurité site internet Maurice", "cybersécurité Maurice", "audit sécurité site web", "suppression malware site web"] },
  "accompagnement-numerique": { title: "Assistance numérique pour entreprises | BIM Africa", description: "Support informatique, assistance client, administration des données et documentation numérique selon le périmètre convenu.", keywords: ["services informatiques pour entreprises", "assistance informatique Maurice", "support informatique externalisé", "externalisation support client"] },
  "projets/noumarmite": { title: "Site web NouMarmite à Maurice | Étude de cas BIM Africa", description: "Découvrez le projet web de NouMarmite : un site en créole mauricien consacré à un restaurant et à sa cuisine locale.", keywords: ["site web restaurant Maurice", "site web en créole mauricien", "projet web NouMarmite"] },
  "projets/mauritius-health-travel": { title: "Site web Mauritius Health Travel | Étude de cas BIM Africa", description: "Un projet web pour présenter des informations sur le voyage médical et faciliter les demandes de renseignements.", keywords: ["site web voyage médical", "site web santé Maurice", "projet Mauritius Health Travel"] },
  "projets/mauritius-travel-tour": { title: "Site web Mauritius Travel & Tour | Étude de cas BIM Africa", description: "Découvrez le site de Mauritius Travel & Tour consacré aux transferts aéroport et excursions privées à Maurice.", keywords: ["site web tourisme Maurice", "site web excursions Maurice", "projet web Mauritius Travel and Tour"] },
  "politique-de-confidentialite": { title: "Politique de confidentialité | BIM Africa", description: "Consultez la politique de confidentialité de BIM Africa et les informations sur le traitement des données personnelles.", keywords: ["politique de confidentialité BIM Africa", "protection données personnelles"] },
  "conditions-d-utilisation": { title: "Conditions d’utilisation | BIM Africa", description: "Consultez les conditions d’utilisation des sites et services de BIM Africa.", keywords: ["conditions d’utilisation BIM Africa", "conditions services numériques"] },
};

const englishForRoute = new Map(publicPagePairs.map(({ en, fr }) => [fr.slice(4) || "home", en]));

export function getFrenchMetadata(route: string): Metadata {
  const content = pages[route] ?? pages.home;
  const frenchUrl = route === "home" ? "https://bim.africa/fr" : `https://bim.africa/fr/${route}`;
  const englishUrl = `https://bim.africa${englishForRoute.get(route) ?? "/"}`;
  return {
    title: content.title,
    description: content.description,
    keywords: content.keywords,
    alternates: {
      canonical: frenchUrl,
      languages: { en: englishUrl, fr: frenchUrl, "x-default": englishUrl },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url: frenchUrl,
      siteName: "BIM Africa",
      locale: "fr_MU",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "BIM Africa" }],
    },
    twitter: { card: "summary_large_image", title: content.title, description: content.description, images: ["/opengraph-image"] },
  };
}

export const frenchMetadataRoutes = Object.keys(pages).filter((route) => route !== "home");
