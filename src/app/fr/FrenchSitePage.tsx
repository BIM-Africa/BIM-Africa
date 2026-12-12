import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, ShieldCheck, Headset, Target, TrendingUp, Code2, Clock3, Settings, Sparkles, ChevronRight, CheckCircle2 } from "lucide-react";
import { jsonLd, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/site";
import { getFrenchMetadata } from "@/lib/frenchMetadata";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import FrenchContactForm from "./FrenchContactForm";
import FrenchHero from "./FrenchHero";
import FrenchServicesPage from "./FrenchServicesPage";
import FrenchServiceDetailPage from "./FrenchServiceDetailPage";
import rahulPhoto from "../../Assests/rahul.jpeg";
import hassanPhoto from "../../Assests/hassan.jpeg";
import quoteImage from "../../Assests/quoteimg.jpeg";

const links = {
  home: "/fr",
  about: "/fr/a-propos",
  services: "/fr/services",
  contact: "/fr/contact",
  web: "/fr/creation-site-web",
  cyber: "/fr/cybersecurite",
  support: "/fr/accompagnement-numerique",
  noumarmite: "/fr/projets/noumarmite",
  health: "/fr/projets/mauritius-health-travel",
  travel: "/fr/projets/mauritius-travel-tour",
  privacy: "/fr/politique-de-confidentialite",
  terms: "/fr/conditions-d-utilisation",
};

const serviceItems = [
  { href: links.web, icon: Globe2, title: "Création de sites web", text: "Conception et développement de sites professionnels, de boutiques en ligne et de plateformes numériques adaptées à vos objectifs." },
  { href: links.cyber, icon: ShieldCheck, title: "Cybersécurité", text: "Évaluation de la sécurité des sites web, recherche de vulnérabilités et accompagnement pour réduire les risques numériques." },
  { href: links.support, icon: Headset, title: "Assistance numérique", text: "Assistance informatique, gestion des demandes, documentation et tâches numériques définies avec votre équipe." },
];

const caseItems = [
  { href: links.noumarmite, logo: "/client-logos/noumarmite.png", alt: "Logo de NouMarmite", title: "NouMarmite", category: "Restauration", text: "Un site en créole mauricien qui présente l’identité et l’offre d’un restaurant local." },
  { href: links.health, logo: "/client-logos/mauritius-health-travel.png", alt: "Logo de Mauritius Health Travel", title: "Mauritius Health Travel", category: "Voyage médical", text: "Un site qui organise les informations sur les prestataires médicaux et les demandes de renseignements." },
  { href: links.travel, logo: "/client-logos/mauritius-travel-tour.png", alt: "Logo de Mauritius Travel & Tour", title: "Mauritius Travel & Tour", category: "Tourisme", text: "Un site pour présenter les transferts aéroport et les excursions privées à Maurice." },
];

const clientLogos = [
  { name: "ASCO Clutch Specialist", src: "/client-logos/asco-clutch-specialist.png", alt: "Logo de ASCO Clutch Specialist" },
  { name: "Mauritius Health Travel", src: "/client-logos/mauritius-health-travel.png", alt: "Logo de Mauritius Health Travel", href: links.health },
  { name: "NDL Auto Parts", src: "/client-logos/ndl-auto-parts.png", alt: "Logo de NDL Auto Parts" },
  { name: "Integrity Line", src: "/client-logos/integrity-line.png", alt: "Logo d’Integrity Line" },
  { name: "Client", src: "/client-logos/client-logo-mark-01.png", alt: "Logo d’un client de BIM Africa" },
  { name: "NouMarmite", src: "/client-logos/noumarmite.png", alt: "Logo de NouMarmite", href: links.noumarmite },
  { name: "C2M Imports", src: "/client-logos/c2m-imports.png", alt: "Logo de C2M Imports" },
  { name: "Client", src: "/client-logos/client-logo-mark-02.png", alt: "Logo d’un client de BIM Africa" },
  { name: "Planète Canine Academy", src: "/client-logos/planete-canine-academy.png", alt: "Logo de Planète Canine Academy" },
  { name: "Virtue Deco Services", src: "/client-logos/virtue-deco-services.png", alt: "Logo de Virtue Deco Services" },
  { name: "Flash Wash", src: "/client-logos/flash-wash.png", alt: "Logo de Flash Wash" },
  { name: "Anytime Car Rental", src: "/client-logos/anytime-car-rental.png", alt: "Logo de Anytime Car Rental" },
  { name: "Mauritius Travel & Tour", src: "/client-logos/mauritius-travel-tour.png", alt: "Logo de Mauritius Travel & Tour", href: links.travel },
];

const serviceDetails = {
  "creation-site-web": {
    eyebrow: "Création de sites web à Maurice",
    title: "Des sites web conçus pour les objectifs de votre entreprise",
    intro: "BIM Africa accompagne les entreprises à Maurice dans la conception et le développement de sites web professionnels. Nous définissons le périmètre avec vous, du contenu et de la structure aux fonctionnalités et à la maintenance.",
    cards: [
      ["Site web professionnel", "Présentez votre entreprise, vos services et vos coordonnées dans une structure claire, adaptée aux mobiles et à vos clients."],
      ["Boutique en ligne", "Planifiez un catalogue, un parcours d’achat, les paiements et les modalités de livraison selon les besoins du projet."],
      ["Refonte et évolution", "Faites évoluer un site existant, améliorez son organisation ou ajoutez des fonctionnalités après une évaluation de la plateforme."],
      ["Maintenance de site web", "Définissez les tâches de maintenance, les mises à jour et l’assistance technique nécessaires à votre site."],
    ],
    faqs: [
      ["Combien coûte la création d’un site web à Maurice ?", "Le coût dépend du nombre de pages, du contenu, du design, des fonctionnalités, du commerce en ligne et des intégrations. L’outil de devis fournit une première estimation ; le périmètre et le prix définitifs sont confirmés avec notre équipe."],
      ["Combien de temps faut-il pour créer un site ?", "Le calendrier dépend du périmètre, des fonctionnalités, de la disponibilité du contenu et des validations. Le calendrier est défini avec vous avant le début du projet."],
      ["Le site sera-t-il adapté aux téléphones ?", "La conception responsive et la navigation sur différents écrans sont prises en compte. Les besoins spécifiques sont précisés pendant le cadrage."],
      ["Pouvez-vous reprendre ou refondre un site existant ?", "Oui. Nous pouvons étudier une refonte, une migration ou l’ajout de fonctionnalités après avoir évalué le site actuel et vos objectifs."],
      ["Le référencement est-il garanti ?", "Nous pouvons intégrer une structure de page claire, des métadonnées et des éléments techniques de base. Le référencement dépend aussi du contenu, de la concurrence et du travail continu ; aucune position Google n’est garantie."],
      ["Créez-vous des boutiques en ligne et des applications métier ?", "Oui. Nous pouvons développer une boutique ou une application web selon les besoins définis, les intégrations et le périmètre convenu."],
      ["L’hébergement et le nom de domaine sont-ils compris ?", "Cela dépend du périmètre convenu. Vérifiez les inclusions et les frais de renouvellement dans la proposition écrite avant de valider."],
    ],
  },
  cybersecurite: {
    eyebrow: "Sécurité des sites web à Maurice",
    title: "Évaluez les risques et renforcez la sécurité de votre site",
    intro: "Nous examinons les éléments convenus de votre site web, identifions les points de vigilance et proposons des mesures adaptées à votre plateforme. La sécurité réduit les risques, mais aucun prestataire ne peut garantir une protection absolue contre toutes les attaques.",
    cards: [
      ["Audit de sécurité", "Examen des configurations, composants et faiblesses pertinentes pour identifier les points nécessitant une attention particulière."],
      ["Détection et suppression de logiciels malveillants", "Analyse d’une activité suspecte et accompagnement sur les mesures de remédiation et de rétablissement adaptées."],
      ["Renforcement du site", "Amélioration des configurations, des contrôles d’accès et des mises à jour selon la technologie utilisée."],
      ["Réponse et rétablissement", "Évaluation de la situation, hiérarchisation des problèmes et définition des étapes de reprise dans le périmètre convenu."],
    ],
    faqs: [
      ["Qu’est-ce qu’un audit de sécurité de site web ?", "C’est l’examen de paramètres de sécurité, de composants web et de faiblesses potentielles afin de relever les risques et de proposer des mesures concrètes."],
      ["Pouvez-vous aider si mon site a été piraté ?", "Nous pouvons évaluer la situation, examiner l’activité suspecte et définir les étapes de remédiation et de rétablissement. Le travail dépend de la compromission, de la plateforme et de l’état du site."],
      ["Proposez-vous une maintenance de sécurité continue ?", "Un accompagnement continu peut être défini selon votre site et le périmètre convenu, par exemple pour les contrôles, mises à jour et sauvegardes."],
      ["La sécurité concerne-t-elle uniquement les boutiques en ligne ?", "Non. Les sites d’entreprise, sites de services, blogs et boutiques peuvent tous être exposés à des risques. Toute présence web mérite des mesures adaptées."],
      ["Pouvez-vous garantir que mon site ne sera jamais piraté ?", "Non. Aucun prestataire ne peut garantir une protection totale contre toutes les attaques. Les mesures de sécurité aident à repérer les faiblesses et à réduire les risques, mais les menaces évoluent."],
      ["Travaillez-vous avec des entreprises en dehors de Maurice ?", "BIM Africa accompagne les entreprises à Maurice et sur des marchés internationaux. Contactez-nous pour discuter de votre environnement technique et du périmètre adapté."],
    ],
  },
  "accompagnement-numerique": {
    eyebrow: "Assistance numérique pour les entreprises",
    title: "Confiez des tâches numériques définies à une équipe d’assistance",
    intro: "BIM Africa aide les entreprises à organiser des tâches de support technique, de service client, d’administration numérique et de documentation. Les responsabilités, accès, délais et contrôles qualité sont définis avant le début de la mission.",
    cards: [
      ["Support informatique et gestion des demandes", "Classement des demandes, dépannage courant, suivi des incidents et documentation des résolutions."],
      ["Assistance client multicanale", "Organisation des demandes par e-mail, téléphone, chat ou WhatsApp selon les consignes et procédures approuvées."],
      ["Procédures et documentation", "Rédaction et mise à jour de procédures, guides internes, politiques et documents de support à partir de vos informations validées."],
      ["Saisie et administration des données", "Mise à jour de dossiers et saisie dans les applications approuvées, avec contrôles selon les critères définis."],
      ["Base de connaissances", "Organisation de FAQ, guides de dépannage et articles d’aide à partir des réponses et informations approuvées."],
      ["Migration et vérification", "Préparation et transfert de données convenues, avec contrôles et signalement des écarts détectés."],
    ],
    faqs: [
      ["Qu’est-ce que l’externalisation du support numérique ?", "Une entreprise confie des tâches techniques, administratives ou de support client à un prestataire externe, selon un périmètre et des responsabilités convenus."],
      ["Puis-je externaliser seulement quelques tâches ?", "Oui. Vous pouvez définir un projet ponctuel, une catégorie de tâches ou une charge récurrente. Le périmètre et le tarif dépendent du travail et des délais attendus."],
      ["Comment la qualité et la confidentialité sont-elles définies ?", "Les consignes, critères de vérification, accès autorisés et règles de traitement des informations sont convenus avant la mission selon les systèmes et les données concernés."],
      ["Pouvez-vous assurer un accompagnement mensuel ?", "Nous pouvons étudier une mission récurrente selon la charge, les besoins et les conditions opérationnelles. Les horaires, délais de réponse, limites de capacité et livrables convenus doivent être documentés."],
      ["Quels systèmes et applications pouvez-vous accompagner ?", "Le périmètre dépend de l’application, des droits d’accès requis et de l’expertise nécessaire. Nous évaluons les systèmes avant de confirmer le service."],
      ["Comment contrôlez-vous la qualité du travail ?", "Nous définissons des consignes, des critères de qualité et des procédures de vérification, qui peuvent inclure le contrôle de dossiers, de demandes ou de rapports d’écarts."],
      ["Pouvez-vous aider à rédiger une politique de protection des données ?", "Oui. Nous pouvons aider à préparer et à maintenir des politiques, procédures internes, consignes de traitement et documents de soutien à partir de vos exigences et informations approuvées."],
      ["Comment démarrer ?", "Contactez-nous avec une description du travail, des systèmes concernés et du type d’assistance recherché. Nous discuterons ensuite du périmètre, de la méthode, des responsabilités et des modalités commerciales."],
    ],
  },
} as const;

function PageHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <section className="relative isolate overflow-hidden px-6 py-12 text-center sm:py-16 md:px-10"><div aria-hidden="true" className="brand-copper-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-full opacity-80"/><div className="mx-auto max-w-[1200px]"><p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#A96B45]/50 bg-[#191B19]/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C89B7C]"><Sparkles className="h-4 w-4"/>{eyebrow}</p><h1 className="mx-auto max-w-4xl text-3xl font-medium leading-tight text-white sm:text-4xl md:text-5xl">{title}</h1><p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/75 sm:text-base">{intro}</p></div></section>;
}

function FaqSection({ faqs, heading = "Questions fréquentes" }: { faqs: ReadonlyArray<readonly [string, string]>; heading?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return <section className="mx-auto grid w-full max-w-[1200px] gap-8 px-6 py-9 sm:py-14 md:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}/><div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C89B7C]">Informations utiles</p><h2 className="text-3xl font-medium text-white sm:text-4xl">{heading}</h2><p className="mt-4 text-sm leading-7 text-white/70">Des réponses claires sur les services de BIM Africa à Maurice.</p></div><div className="divide-y divide-white/10 rounded-xl border-y border-white/10">{faqs.map(([q,a])=><details key={q} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white marker:content-none sm:text-base">{q}<ChevronRight className="h-5 w-5 shrink-0 text-[#C89B7C] transition group-open:rotate-90"/></summary><p className="mt-3 pr-6 text-sm leading-7 text-white/70">{a}</p></details>)}</div></section>;
}

function ContactCta() {
  return <section className="mx-auto max-w-7xl px-6 py-10 md:px-10"><div className="rounded-3xl border border-white/10 bg-[#20231F] px-6 py-10 text-center sm:px-10"><h2 className="text-2xl font-medium text-white sm:text-3xl">Parlons de votre projet</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/70">Décrivez vos besoins et nous échangerons avec vous sur les prochaines étapes.</p><Link href={links.contact} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8D5638] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#593B2C]">Contacter BIM Africa <ArrowRight size={16} /></Link></div></section>;
}

function FrenchWorkTogether() {
  return <section className="relative overflow-hidden py-10 text-center sm:py-10 lg:py-10"><div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6"><p className="mb-6 text-lg text-white sm:mb-8 sm:text-xl lg:text-2xl">Construire. <span className="text-[#C89B7C]">Protéger.</span> Accompagner.</p><h2 className="text-4xl tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-10xl">TRAVAILLONS</h2><div className="relative z-10 -mt-4 mb-[-1rem] flex justify-center sm:-mt-6 sm:mb-[-1.5rem] md:-mt-8 md:mb-[-1.75rem] lg:-mt-3 lg:mb-[-2rem] xl:-mt-10"><a href="https://quotation.bim.africa/" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir l’outil de devis en ligne, actuellement en anglais"><span className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#A96B45] bg-[#8D5638] text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#191B19] sm:h-24 sm:w-24 sm:text-sm lg:h-32 lg:w-32">DEVIS<br/>EN LIGNE<br/>(ANGLAIS)</span></a></div><h2 className="text-4xl tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-10xl">ENSEMBLE</h2></div></section>;
}

function HomePage() {
  const faqs: [string, string][] = [
    ["Quels services BIM Africa propose-t-elle à Maurice ?", "BIM Africa propose la création et la maintenance de sites web, la cybersécurité et l’assistance numérique pour les entreprises."],
    ["Combien coûte un site web à Maurice ?", "Le prix dépend du contenu, du nombre de pages et des fonctionnalités souhaitées. L’outil de devis en ligne donne une estimation initiale ; le prix final est confirmé après définition du périmètre."],
    ["BIM Africa travaille-t-elle avec des entreprises à l’étranger ?", "Nous pouvons étudier les demandes d’entreprises à Maurice et sur d’autres marchés. Contactez-nous pour discuter de votre contexte et de vos besoins."],
    ["Comment demander un devis pour la création d’un site web ?", "Utilisez l’outil de devis instantané BIM Africa pour préciser votre entreprise et les besoins du site. Il fournit une première estimation ; le devis définitif dépend du périmètre confirmé."],
  ];
  return <>
    <FrenchHero />
    <section className="relative overflow-hidden py-9 sm:py-14"><div aria-hidden="true" className="brand-copper-glow pointer-events-none absolute inset-0 opacity-60"/><div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10"><div className="mb-6 sm:mb-8"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C89B7C]">Nos services aux entreprises</p><h2 className="text-3xl leading-tight text-white sm:text-4xl md:text-5xl"><span className="text-[#C89B7C]">Construire. Protéger. Accompagner.</span><br/>Nos services</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">Des sites web professionnels aux plateformes de vente, en passant par la sécurité et la maintenance, BIM Africa accompagne les entreprises dans la gestion de leurs outils numériques.</p></div><div className="grid gap-6 sm:gap-8 lg:grid-cols-3 lg:gap-14">{serviceItems.map(({ href, icon: Icon, title, text }) => <Link key={href} href={href} className="rounded-3xl border border-[#A96B45] bg-[#191B19]/40 p-5 transition-all hover:bg-[#191B19]/60 sm:p-6"><div className="flex items-center gap-3 text-[#C89B7C]"><Icon aria-hidden="true" className="h-9 w-9 shrink-0" strokeWidth={1.6}/><span className="inline-flex items-center gap-1 text-sm font-medium text-white group-hover:text-[#C89B7C]">En savoir plus <ArrowRight size={16}/></span></div><h3 className="mt-4 text-xl text-[#C89B7C] sm:text-2xl">{title}</h3><p className="mt-2 text-xs leading-relaxed text-white sm:text-sm">{text}</p></Link>)}</div></div></section>
    <section className="client-projects-section w-full px-6 py-10 sm:py-14"><div className="mx-auto max-w-[1200px] md:px-10"><div className="text-center"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#A96B45]">Nos clients et projets</p><h2 className="text-xl font-semibold text-[#F3EEE4] sm:text-2xl">Des entreprises nous font confiance pour des projets concrets</h2><p className="mt-2 text-sm text-white/70">Découvrez une sélection d’entreprises et de projets numériques associés à BIM Africa.</p></div><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{clientLogos.map((client) => <div key={`${client.name}-${client.src}`} className="client-project-card flex min-h-[104px] items-center justify-center rounded-xl p-4 transition sm:min-h-[116px] sm:p-5">{client.href ? <Link href={client.href} aria-label={`Voir le projet ${client.name}`} className="relative flex h-14 w-full items-center"><Image src={client.src} alt={client.alt} fill sizes="(max-width: 639px) 40vw, 220px" className="object-contain"/></Link> : <div role="img" aria-label={client.alt} className="relative h-14 w-full"><Image src={client.src} alt="" fill sizes="(max-width: 639px) 40vw, 220px" className="object-contain"/></div>}</div>)}</div></div></section>
    <section className="mx-auto max-w-[1200px] border-t border-white/10 px-6 py-9 md:px-10 sm:py-14"><div className="mb-7"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C89B7C]">Projets sélectionnés</p><h2 className="text-3xl font-medium text-white sm:text-4xl">Histoires de <span className="text-[#C89B7C]">clients</span></h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">Découvrez comment BIM Africa crée des sites web et des plateformes numériques pour des entreprises de différents secteurs.</p></div><div className="story-slider flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3">{caseItems.map((project)=><Link key={project.href} href={project.href} className="flex w-[86%] shrink-0 snap-start flex-col rounded-[24px] border border-[#A96B45]/80 bg-[#191B19]/40 p-6 transition hover:bg-[#191B19]/60 sm:w-[48%] lg:w-[calc(33.333%-14px)]"><p className="mb-4 text-xl text-[#C89B7C]">{project.category}</p><p className="mb-4 text-sm text-white">{project.title}</p><div className="relative mb-4 flex h-16 w-full items-center"><Image src={project.logo} alt={project.alt} fill sizes="320px" className="max-h-14 object-contain object-left"/></div><p className="flex-1 text-sm leading-6 text-white/85">{project.text}</p><span className="mt-6 inline-flex items-center gap-2 text-sm text-white underline underline-offset-4">Lire l’étude de cas <ArrowRight size={16}/></span></Link>)}</div></section>
    <section className="mx-auto w-full max-w-[1200px] border-t border-white/10 px-6 py-9 sm:py-14 md:px-10"><div className="mb-8 max-w-3xl"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C89B7C]">Bien plus qu’un site web</p><h2 className="text-3xl font-medium leading-tight text-white sm:text-4xl">Comment nos plateformes numériques <span className="text-[#C89B7C]">font avancer votre entreprise</span></h2><p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">Aidez vos clients à découvrir votre entreprise, à comprendre vos services et à agir, tout en gardant vos outils numériques sécurisés et accompagnés.</p></div><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">{[[Target,"Générer plus de demandes","Présentez vos services clairement et permettez aux clients de demander des informations ou de vous contacter."],[TrendingUp,"Soutenir les ventes","Utilisez des pages produits et services pour convertir les visites pertinentes en échanges commerciaux."],[ShieldCheck,"Protéger vos actifs numériques","Repérez les vulnérabilités et réduisez les risques de compromission et d’interruption."],[Headset,"Maintenir vos opérations","Bénéficiez d’aide pour les mises à jour, le dépannage et la maintenance du site."]].map(([Icon,title,text])=><div key={String(title)} className="flex gap-4 border-white/15 sm:border-r sm:pr-5"><Icon aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-[#C89B7C]"/><div><h3 className="font-semibold text-white">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-white/70">{String(text)}</p></div></div>)}</div></section>
    <section className="mx-auto w-full max-w-[1200px] border-t border-white/10 px-6 py-9 sm:py-14 md:px-10"><div className="mb-8 max-w-3xl"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C89B7C]">Au-delà d’un site d’entreprise standard</p><h2 className="text-3xl font-medium leading-tight text-white sm:text-4xl">Des plateformes numériques adaptées <span className="text-[#C89B7C]">à vos objectifs</span></h2><p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">Nous créons des sites et plateformes qui facilitent les demandes, les réservations, la présentation de produits et les ventes en ligne.</p></div><div className="grid gap-5 md:grid-cols-3">{[[Code2,"Sites web générateurs de demandes","Pages de services claires, formulaires de contact et accès WhatsApp pour faciliter les demandes."],[Clock3,"Réservation et parcours client","Parcours de réservation et de demande de rendez-vous qui organisent les échanges avec les clients."],[Settings,"Commerce en ligne et plateformes métier","Boutiques, catalogues consultables et applications adaptées aux processus de votre entreprise."]].map(([Icon,title,text])=><article key={String(title)} className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#191B19]/35 p-6 transition hover:border-[#A96B45]/70"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8D5638]/10 text-[#C89B7C]"><Icon aria-hidden="true" size={25}/></div><h3 className="text-xl font-semibold text-white">{String(title)}</h3><p className="mt-3 flex-1 text-sm leading-7 text-white/70">{String(text)}</p></article>)}</div></section>
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-2 md:px-10"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C89B7C]">Estimation de projet</p><h2 className="mt-3 text-2xl font-medium text-white sm:text-3xl">Préparez votre demande de devis</h2><p className="mt-4 leading-7 text-white/70">L’outil de devis BIM Africa recueille les informations de base sur votre projet et fournit une première estimation. Le périmètre et le prix définitifs doivent être confirmés avec l’équipe. L’outil est actuellement en anglais.</p><a href="https://quotation.bim.africa/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8D5638] px-6 py-3 text-sm font-semibold text-white">Ouvrir l’outil de devis (anglais) <ArrowRight size={16}/></a></div><div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/10 bg-[#20231F]/50 p-3"><Image src={quoteImage} alt="Aperçu de l’outil de devis instantané de BIM Africa, en anglais" fill sizes="(max-width: 1023px) 90vw, 560px" className="object-contain"/></div></section>
    <FaqSection faqs={faqs}/>
    <FrenchWorkTogether/>
  </>;
}

function AboutPage() {
  return <>
    <PageHeading eyebrow="À propos de BIM Africa" title="Des racines mauriciennes, une portée internationale" intro="Fondée par Rahul en 2019 et constituée à Maurice en 2022, BIM Africa accompagne les entreprises dans la création de sites web, la cybersécurité et l’assistance numérique." />
    <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-12 md:grid-cols-2 md:px-10"><div className="rounded-2xl border border-white/10 bg-[#20231F]/50 p-7"><h2 className="text-2xl font-medium text-white">Notre approche</h2><p className="mt-4 leading-7 text-white/75">Nous aidons les organisations à construire, protéger et soutenir les outils numériques dont elles dépendent. Notre travail commence par la compréhension de vos objectifs, puis par un périmètre clair et des solutions adaptées à vos besoins.</p><p className="mt-4 leading-7 text-white/75">Découvrez nos services de <Link href={links.web} className="text-[#C89B7C] underline">création de sites web</Link>, de <Link href={links.cyber} className="text-[#C89B7C] underline">cybersécurité</Link> et d’<Link href={links.support} className="text-[#C89B7C] underline">assistance numérique</Link>.</p></div><div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#20231F]"><Image src="/rahul-home-hero.webp" alt="Rahul Mohabir, fondateur de BIM Africa" fill sizes="(max-width: 767px) 90vw, 550px" className="object-contain"/></div></section>
    <section className="mx-auto max-w-7xl px-6 pb-12 text-center md:px-10"><h2 className="text-2xl font-medium text-white sm:text-3xl">Les personnes derrière BIM Africa</h2><p className="mx-auto mt-3 max-w-3xl text-white/70">Une équipe qui réunit stratégie, expertise technique et expérience opérationnelle.</p><div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">{[{name:"Rahul Mohabir",role:"Directeur général",image:rahulPhoto,profile:"/profiles/rahul-mohabir.pdf",text:"Rahul définit l’orientation et la croissance de BIM Africa, en associant compréhension des enjeux d’entreprise et expertise technologique."},{name:"Hassan Omar",role:"Responsable de l’ingénierie",image:hassanPhoto,profile:"/profiles/hassan-omar.pdf",text:"Hassan dirige l’ingénierie, le développement web, l’architecture logicielle et les pratiques de sécurité des solutions de BIM Africa."}].map((p)=><article key={p.name} className="overflow-hidden rounded-2xl border border-white/10 bg-[#20231F]/50"><div className="relative aspect-[3/4] bg-[#191B19]"><Image src={p.image} alt={`Portrait de ${p.name}, ${p.role} chez BIM Africa`} fill sizes="(max-width: 639px) 90vw, 360px" className="object-cover"/></div><div className="p-6"><h3 className="text-lg font-semibold text-white">{p.name}</h3><p className="mt-1 text-sm text-[#C89B7C]">{p.role}</p><p className="mt-4 text-sm leading-6 text-white/70">{p.text}</p><a href={p.profile} className="mt-5 inline-block text-sm text-[#C89B7C] underline">Télécharger le profil</a></div></article>)}</div></section>
    <section className="relative overflow-hidden bg-[#20231F]/50 px-6 py-12 md:px-10"><div aria-hidden="true" className="brand-sage-glow pointer-events-none absolute inset-0 opacity-60"/><div className="relative mx-auto max-w-7xl text-center"><h2 className="text-2xl font-medium text-white sm:text-3xl">Ce que vous pouvez attendre de nous</h2><p className="mx-auto mt-4 max-w-3xl leading-7 text-white/70">Nous communiquons clairement, privilégions les solutions pratiques, restons disponibles et entretenons des relations qui se poursuivent au-delà du projet initial.</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[[CheckCircle2,"Clarté","Des échanges directs, des recommandations expliquées et un périmètre compréhensible dès le départ."],[Target,"Pragmatisme","Des solutions adaptées aux besoins de l’entreprise, sans complexité inutile."],[Headset,"Disponibilité","Un accès direct à l’équipe responsable lorsque votre projet nécessite une attention particulière."],[Clock3,"Dans la durée","Un accompagnement possible pour la maintenance, les améliorations et les besoins qui évoluent."]].map(([Icon,title,text])=><article key={String(title)} className="rounded-2xl border border-[#A96B45] bg-[#191B19]/40 p-6"><div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#A96B45] bg-[#191B19]/60 text-[#C89B7C]"><Icon className="h-6 w-6" aria-hidden="true"/></div><h3 className="font-semibold uppercase tracking-wide text-[#C89B7C]">{String(title)}</h3><p className="mt-3 text-sm leading-6 text-white/75">{String(text)}</p></article>)}</div></div></section>
    <FrenchWorkTogether/>
  </>;
}

function ProjectPage({ project }: { project: "noumarmite" | "health" | "travel" }) {
  const item = caseItems.find((p) => p.href === links[project])!;
  const copy = {
    noumarmite: { title:"Création du site web de NouMarmite à Maurice", intro:"NouMarmite est un restaurant familial à Maurice qui propose une cuisine créole. Le projet consistait à créer une présence en ligne présentant le restaurant et son offre dans le contexte linguistique et culturel local.", sections:[["Le besoin","Le restaurant souhaitait un site en créole mauricien, avec des informations claires sur son identité et sa cuisine."],["Le travail réalisé","BIM Africa a planifié, conçu et développé un site qui présente l’offre du restaurant et facilite sa consultation sur différents écrans."],["Le résultat","Le site offre à NouMarmite un espace en ligne dédié où les visiteurs peuvent découvrir le restaurant en créole mauricien."]] },
    health: { title:"Site web de Mauritius Health Travel", intro:"Mauritius Health Travel aide des patients à explorer des possibilités de déplacement médical vers l’Inde. Le site présente des informations sur les prestataires, les traitements, les consultations et l’accompagnement après traitement.", sections:[["Le besoin","Le site devait organiser l’information sur le voyage médical et offrir aux patients un moyen de demander des renseignements."],["Le travail réalisé","BIM Africa a structuré les contenus et les parcours d’information pour permettre aux visiteurs de comprendre le service et d’envoyer une demande."],["Le résultat","Le site donne à Mauritius Health Travel un espace pour présenter son offre et guider les visiteurs vers une prise de contact. BIM Africa ne fournit pas de conseil médical ; les décisions de traitement relèvent des patients et de professionnels de santé qualifiés."]] },
    travel: { title:"Site web de Mauritius Travel & Tour", intro:"Mauritius Travel & Tour est un service local de taxi et d’excursions conduit par Adil, chauffeur de taxi agréé à Maurice. Le site présente les transferts aéroport, les excursions privées et les moyens de demander une réservation.", sections:[["Le besoin","Les visiteurs devaient pouvoir comprendre les options de transport, découvrir les excursions régionales et trouver les informations nécessaires pour contacter le chauffeur."],["Le travail réalisé","BIM Africa a organisé les contenus autour des transferts aéroport, des excursions dans le Nord, le Sud, l’Est et l’Ouest, ainsi que des questions fréquentes."],["Le résultat","Le site présente les services et fournit un chemin direct vers WhatsApp pour les demandes de renseignements et de réservation."]] },
  }[project];
  const clientUrl = project === "noumarmite" ? "https://noumarmite.com/" : project === "health" ? "https://mauritiushealthtravel.bim.africa/" : "https://mauritiustraveltour.com/";
  return <><PageHeading eyebrow={`Étude de cas · ${item.title}`} title={copy.title} intro={copy.intro}/><main className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-3 md:px-10"><article className="rounded-2xl border border-white/10 bg-[#191B19]/30 p-6 sm:p-8 md:p-12 lg:col-span-2"><div className="mb-6 flex items-center gap-4"><Image src={item.logo} alt={item.alt} width={96} height={64} className="h-12 w-16 rounded-xl object-contain"/><p className="text-sm font-medium uppercase tracking-wide text-gray-300">Étude de cas : <span className="font-semibold text-[#C89B7C]">{item.title}</span></p></div><div className="mb-6 flex flex-wrap gap-3"><span className="inline-flex items-center rounded-full bg-[#333333] px-4 py-2 text-xs text-white">Secteur : {item.category}</span><span className="inline-flex items-center rounded-full bg-[#333333] px-4 py-2 text-xs text-white">Service : conception et développement web</span><a href={clientUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-[#333333] px-4 py-2 text-xs text-white hover:border hover:border-[#A96B45]">Visiter le site</a></div><h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">{copy.title}</h2>{copy.sections.map(([title,text])=><section key={title} className="mb-8"><h3 className="mb-2 font-semibold text-[#C89B7C]">{title}</h3><p className="leading-7 text-white/90">{text}</p></section>)}<div className="rounded-xl border border-white/10 bg-[#20231F]/50 p-5"><h3 className="mb-3 font-semibold text-[#C89B7C]">Détails du projet</h3><ul className="space-y-2 text-sm leading-6 text-white/85"><li>✓ Une présence numérique adaptée à l’entreprise</li><li>✓ Un parcours clair sur ordinateur et mobile</li><li>✓ Des contenus et fonctionnalités définis selon le projet</li></ul></div></article><aside className="space-y-6"><section className="rounded-3xl bg-[#8D5638] p-6"><div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#A96B45]"><TrendingUp className="h-7 w-7 text-white"/></div><h2 className="text-center text-xl font-semibold text-white">Votre entreprise pourrait être notre prochain projet.</h2><p className="mt-2 text-center text-white">Créons un site web qui renforce votre marque et accompagne le développement de votre activité.</p><a href="https://quotation.bim.africa/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-[#8D5638] hover:bg-[#D8C9B5]"><Globe2 className="h-4 w-4"/> Démarrer un projet</a><div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white"><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> Adapté à vos besoins</span><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> Conçu pour durer</span></div></section><section className="rounded-3xl border border-white/10 bg-[#191B19]/40 p-6"><h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white"><Sparkles className="h-5 w-5 text-[#C89B7C]"/> Nos services</h2>{[{href:links.web,title:"Création de sites web",desc:"Des sites conçus selon vos contenus et objectifs."},{href:links.cyber,title:"Sécurité des sites web",desc:"Évaluation et accompagnement face aux risques."},{href:links.support,title:"Assistance numérique",desc:"Support technique et administratif défini avec vous."}].map((service)=><div key={service.href} className="mb-3 rounded-2xl border border-white/10 p-4"><Link href={service.href} className="font-semibold text-white hover:text-[#C89B7C]">{service.title}</Link><p className="text-sm text-gray-300">{service.desc}</p></div>)}<Link href={links.services} className="mt-2 block rounded-xl bg-[#8D5638] px-5 py-3 text-center font-semibold text-white">Voir tous les services</Link></section></aside></main><ContactCta/></>;
}

const legalSections = {
  privacy: [
    ["Introduction", "La présente politique de confidentialité s’applique à BIM Africa, exploitée par Brand Image Marketer Ltd (« nous »), y compris au site bim.africa et à ses sous-domaines, tels que quotation.bim.africa (les « Sites »). Nous respectons votre vie privée et nous engageons à protéger vos informations personnelles conformément à la loi mauricienne sur la protection des données (DPA) et au Règlement général sur la protection des données de l’Union européenne (RGPD)."],
    ["1. Informations collectées", "Nous recueillons uniquement les données personnelles minimales nécessaires à la fourniture de nos services et de nos devis. Elles peuvent comprendre : les coordonnées (nom complet, entreprise, adresse e-mail, numéro de téléphone et pays) ; les informations que vous saisissez dans l’outil de devis instantané de quotation.bim.africa afin de générer une estimation personnalisée ; ainsi que certaines données limitées de navigation (type de navigateur et d’appareil, activité de session) collectées par des cookies et outils d’analyse pour améliorer l’expérience utilisateur et les performances du site. Nous ne recueillons pas les adresses IP ni de données techniques inutiles au-delà de ce qui est essentiel."],
    ["2. Utilisation des informations", "Nous traitons vos données pour fournir des devis instantanés et donner suite avec des propositions adaptées ; fournir nos services, notamment la conception et le développement de sites web, la maintenance, la cybersécurité et la gestion des menaces, ainsi que l’externalisation de l’assistance numérique ; améliorer nos Sites, l’expérience utilisateur et l’efficacité du marketing ; et respecter nos obligations légales et réglementaires."],
    ["3. Protection des données", "Les Sites et outils utilisent le chiffrement SSL. Les données sont traitées et conservées conformément au RGPD. L’accès aux données personnelles est strictement limité au personnel autorisé. Vos données ne sont ni vendues ni communiquées à des tiers."],
    ["4. Cookies", "Nos Sites utilisent des cookies et des technologies similaires pour améliorer l’expérience utilisateur, analyser le trafic et les performances et optimiser les campagnes marketing. Vous pouvez désactiver ou gérer les cookies dans les paramètres de votre navigateur."],
    ["5. Conservation des données", "Nous conservons les données personnelles uniquement pendant la durée nécessaire à la fourniture de nos services, au respect des exigences légales ou au règlement des litiges."],
    ["6. Vos droits", "Selon votre juridiction, notamment à Maurice et dans l’Union européenne, vous pouvez avoir le droit d’accéder à vos données personnelles, de les rectifier ou de les supprimer ; de limiter ou de contester leur traitement ; de demander leur portabilité ; et de retirer votre consentement à tout moment. Pour exercer ces droits, contactez-nous à info@bim.africa."],
    ["7. Services tiers", "Nous pouvons utiliser des prestataires tiers sécurisés, par exemple pour l’analyse ou les outils de messagerie, uniquement à des fins opérationnelles. Ils sont contractuellement tenus de protéger vos informations."],
    ["8. Modifications de cette politique", "Nous pouvons mettre à jour cette politique pour tenir compte des évolutions réglementaires, technologiques ou de nos pratiques commerciales. La version mise à jour est publiée sur bim.africa."],
    ["9. Nous contacter", "Pour toute question relative à la confidentialité, écrivez à info@bim.africa."],
  ],
  terms: [
    ["Introduction", "Les présentes conditions régissent votre utilisation de bim.africa et de ses sous-domaines, y compris l’outil de devis instantané de quotation.bim.africa (les « Sites »). En utilisant nos Sites, vous acceptez ces conditions."],
    ["1. Informations sur la société", "BIM Africa est exploitée par Brand Image Marketer Ltd, société constituée à Maurice."],
    ["2. Services", "Nos services comprennent, sans s’y limiter, la conception, le développement, la maintenance et la mise à niveau de sites web ; la cybersécurité et la gestion des menaces ; ainsi que l’externalisation de l’assistance numérique."],
    ["3. Utilisation de l’outil de devis instantané", "Lorsque vous utilisez l’outil de devis de quotation.bim.africa, vous vous engagez à fournir des coordonnées exactes. Les devis générés restent soumis à l’intégration du client, à la vérification et à l’acceptation de BIM Africa avant de devenir contraignants. L’envoi de vos coordonnées ne crée pas de relation client tant que BIM Africa ne vous a pas formellement accepté et intégré."],
    ["4. Responsabilités de l’utilisateur", "Vous vous engagez à ne pas utiliser les Sites de manière abusive, tenter d’accéder sans autorisation à nos systèmes ni fournir des informations fausses ou trompeuses."],
    ["5. Propriété intellectuelle", "L’ensemble des contenus, marques, designs et codes présents sur les Sites demeure la propriété de Brand Image Marketer Ltd. Ils ne peuvent être copiés, distribués ou réutilisés sans autorisation préalable."],
    ["6. Limitation de responsabilité", "Bien que nous cherchions à assurer l’exactitude et la fiabilité des Sites, BIM Africa ne saurait être tenue responsable des dommages indirects, accessoires ou consécutifs ; de la confiance accordée aux devis automatisés sans acceptation formelle ; ni des interruptions, retards ou erreurs causés par des services tiers."],
    ["7. Protection des données", "Nous respectons la loi mauricienne sur la protection des données (DPA) et le RGPD. Pour plus de détails, consultez notre politique de confidentialité."],
    ["8. Suspension ou fin d’utilisation", "Nous nous réservons le droit de suspendre ou de mettre fin à l’accès à nos Sites si nous détectons un usage abusif, une violation de nos règles ou une activité illégale."],
    ["9. Droit applicable", "Ces conditions sont régies par le droit de la République de Maurice."],
    ["10. Nous contacter", "Pour toute question relative à ces conditions, écrivez à info@bim.africa."],
  ],
};

function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const privacy = kind === "privacy";
  const title = privacy ? "Politique de confidentialité" : "Conditions d’utilisation";
  return <><PageHeading eyebrow="BIM Africa" title={title} intro={privacy ? "Comment nous recueillons et utilisons les informations liées à l’utilisation de notre site et de nos services." : "Les conditions applicables à l’utilisation du site et aux services de BIM Africa."}/><article className="mx-auto mb-12 max-w-[1200px] rounded-2xl border border-white/10 bg-[#191B19]/30 px-6 py-8 md:px-12 md:py-12">{legalSections[kind].map(([heading, text])=><section key={heading} className="mb-7"><h2 className="font-semibold text-[#C89B7C]">{heading}</h2><p className="mt-2 leading-7 text-white/80">{text}</p></section>)}</article></>;
}

export default function FrenchSitePage({ route }: { route: string }) {
  let page: React.ReactNode;
  if (route === "home") page = <HomePage/>;
  else if (route === "a-propos") page = <AboutPage/>;
  else if (route === "services") page = <FrenchServicesPage/>;
  else if (route === "creation-site-web" || route === "cybersecurite" || route === "accompagnement-numerique") page = <FrenchServiceDetailPage kind={route} data={serviceDetails[route]}/>;
  else if (route === "projets/noumarmite") page = <ProjectPage project="noumarmite"/>;
  else if (route === "projets/mauritius-health-travel") page = <ProjectPage project="health"/>;
  else if (route === "projets/mauritius-travel-tour") page = <ProjectPage project="travel"/>;
  else if (route === "politique-de-confidentialite") page = <LegalPage kind="privacy"/>;
  else if (route === "conditions-d-utilisation") page = <LegalPage kind="terms"/>;
  else if (route === "contact") page = <><PageHeading eyebrow="Contactez BIM Africa" title="Parlons de votre projet numérique" intro="Contactez notre équipe à propos de la création d’un site web, de la cybersécurité ou de l’assistance numérique pour votre entreprise."/><FrenchContactForm/><section className="mx-auto max-w-7xl px-6 pb-12 md:px-10"><div className="rounded-2xl border border-white/10 bg-[#20231F]/50 p-7"><h2 className="text-center text-2xl font-medium text-white">Un partenaire. Une vision d’ensemble.</h2><div className="mt-7 grid gap-6 md:grid-cols-3">{[["Voir au-delà du site web", "Un site fait partie du fonctionnement de votre entreprise. Nous prenons en compte ses liens avec les clients, les processus et les besoins opérationnels."],["La technologie au service d’un objectif", "Du site professionnel aux applications métier et à la sécurité, nous étudions l’approche adaptée à la tâche."],["Vous accompagner dans la durée", "La maintenance, la sécurité et l’assistance technique peuvent se poursuivre à mesure que votre entreprise évolue."]].map(([title,text])=><article key={title}><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-white/70">{text}</p></article>)}</div></div></section><FrenchWorkTogether/></>;
  else page = <PageHeading eyebrow="BIM Africa" title="Page introuvable" intro="La page demandée n’existe pas ou a été déplacée."/>;

  const pageMetadata = getFrenchMetadata(route);
  const url = `https://bim.africa${route === "home" ? "/fr" : `/fr/${route}`}`;
  const pageTitle = typeof pageMetadata.title === "string" ? pageMetadata.title : "BIM Africa";
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://bim.africa/fr" },
      ...(route === "home" ? [] : [{ "@type": "ListItem", position: 2, name: pageTitle.replace(/\s*\|\s*BIM Africa$/, ""), item: url }]),
    ],
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: pageTitle,
    description: pageMetadata.description,
    inLanguage: "fr-MU",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    breadcrumb,
  };

  return <div lang="fr" className="min-h-screen overflow-x-hidden text-white"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageSchema) }}/><Navbar locale="fr"/><main id="main-content" lang="fr">{page}</main><Footer locale="fr"/></div>;
}
