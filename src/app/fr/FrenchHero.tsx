"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Headset, MessageCircle, ShieldCheck, Target, TrendingUp } from "lucide-react";

const slides = [
  {
    eyebrow: "CRÉATION DE SITES WEB · CYBERSÉCURITÉ · ASSISTANCE NUMÉRIQUE",
    heading: "Création de sites web pour les entreprises à Maurice.",
    description: "BIM Africa conçoit et développe des sites web professionnels à Maurice, des sites d’entreprise aux boutiques en ligne, avec maintenance et assistance numérique.",
  },
  {
    eyebrow: "CYBERSÉCURITÉ · PROTECTION DES SITES WEB",
    heading: "Sécurité et cybersécurité des sites web à Maurice.",
    description: "Nos services de cybersécurité aident les entreprises à évaluer la sécurité de leur site, repérer les vulnérabilités et planifier des mesures de protection et de rétablissement.",
  },
  {
    eyebrow: "MAINTENANCE DE SITES WEB · ASSISTANCE NUMÉRIQUE",
    heading: "Maintenance de sites web et assistance numérique à Maurice.",
    description: "Bénéficiez de maintenance, de dépannage technique et d’une assistance numérique pour vos demandes récurrentes, votre service client et votre administration numérique.",
  },
];

export default function FrenchHero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  return <section aria-label="Création web, cybersécurité et assistance numérique BIM Africa" className="relative overflow-hidden pt-8 pb-0 sm:pt-12 lg:pt-14">
    <style>{`@keyframes heroSlideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } } .hero-slide-content { animation: heroSlideIn 320ms ease-out; } @media (prefers-reduced-motion: reduce) { .hero-slide-content { animation: none; } }`}</style>
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] overflow-hidden lg:block">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(130,10,5,0.38),transparent_56%),linear-gradient(90deg,transparent,rgba(12,4,4,0.55))]" />
      <div className="absolute -right-10 top-[-12%] h-[125%] w-[29%] -skew-x-[27deg] bg-[#8D5638]" />
      <div className="absolute right-[23%] top-[-12%] h-[125%] w-[9%] -skew-x-[27deg] bg-[#593B2C]/80" />
    </div>
    <div className="relative mx-auto w-full max-w-[1240px] px-6 md:px-10">
      <div className="relative grid min-h-[390px] items-center gap-3 lg:min-h-[440px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-0">
        <div className="relative z-10 max-w-[620px] py-5 text-left sm:py-8 lg:py-10">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#C89B7C] sm:text-xs">{slides[active].eyebrow}</p>
          <div key={active} className="hero-slide-content" aria-live="polite" aria-atomic="true">
            <h1 className="max-w-[610px] text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px] xl:text-[49px]">{slides[active].heading}</h1>
            <p className="mt-4 max-w-[570px] text-[13px] leading-[1.55] text-white/85 sm:text-[15px] sm:leading-6">{slides[active].description}</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/fr/contact" className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#8D5638] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#593B2C] focus:outline-none focus:ring-2 focus:ring-[#A96B45] sm:px-7"><MessageCircle size={16}/> Parlons de votre projet</Link>
            <a href="https://quotation.bim.africa/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:border-[#A96B45] hover:text-[#C89B7C] sm:px-7">Devis en ligne (anglais) <ArrowRight size={16}/></a>
          </div>
        </div>
        <div className="relative mx-auto flex h-[300px] w-full max-w-[570px] items-center justify-center sm:h-[370px] lg:mt-0 lg:h-[440px] lg:max-w-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_50%,rgba(169,107,69,0.20),transparent_58%)]" />
          <div className="absolute right-[8%] top-0 h-full w-[43%] -skew-x-[25deg] bg-[#8D5638]" aria-hidden="true" />
          <div className="absolute right-[39%] top-0 h-full w-[12%] -skew-x-[25deg] bg-[#593B2C]/75" aria-hidden="true" />
          <Image src="/rahul-home-hero-cutout.webp" alt="Rahul Mohabir, fondateur de BIM Africa" fill sizes="(max-width: 1023px) calc(100vw - 48px), 570px" className="z-10 object-contain object-center" priority fetchPriority="high" />
        </div>
        <button type="button" onClick={() => setActive((active + slides.length - 1) % slides.length)} aria-label="Diapositive précédente" className="absolute left-0 top-[46%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/35 bg-[#191B19]/60 text-white transition hover:border-[#A96B45] hover:text-[#C89B7C] sm:flex lg:left-[-22px]"><ChevronLeft size={22}/></button>
        <button type="button" onClick={() => setActive((active + 1) % slides.length)} aria-label="Diapositive suivante" className="absolute right-0 top-[46%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-white/35 bg-[#191B19]/60 text-white transition hover:border-[#A96B45] hover:text-[#C89B7C] sm:flex lg:right-[-22px]"><ChevronRight size={22}/></button>
        <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 lg:bottom-3">{slides.map((slide, index) => <button key={slide.eyebrow} type="button" aria-label={`Afficher la diapositive ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all ${active === index ? "w-2.5 bg-[#8D5638]" : "w-2.5 bg-white/45 hover:bg-white/80"}`}/>)}</div>
      </div>
    </div>
    <div className="relative z-20 mx-auto mt-7 w-full max-w-[1240px] border-y border-white/15 bg-[#191B19] px-6 py-5 md:px-10 lg:mt-3 lg:py-6">
      <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4 sm:gap-5">
        {[[TrendingUp,"Générer plus de demandes"],[Target,"Attirer les bons clients"],[ShieldCheck,"Sécuriser votre activité"],[Headset,"Assurer la continuité"]].map(([Icon,label]) => <div key={String(label)} className="relative z-10 flex min-h-[58px] min-w-0 items-center gap-3 bg-[#191B19] py-2 sm:border-r sm:border-white/20 sm:pr-4"><Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-[#C89B7C]"/><span className="relative z-10 block whitespace-normal text-[13px] font-semibold leading-[1.35] text-white sm:text-sm">{String(label)}</span></div>)}
      </div>
    </div>
  </section>;
}
