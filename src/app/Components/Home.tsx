"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Shield,
  Globe,
  Clock,
  Target,
  Headset,
  TrendingUp,
  MessageCircle,
  Code2,
  CalendarDays,
  ShoppingCart,
} from "lucide-react";
import quote from "../../Assests/quoteimg.jpeg";

/* Existing BIM Africa assets and components */
import logo from "../../Assests/srv.svg";
import man from "../../Assests/bim-africa-rahul-mohabir.jpg";
import noumarmite from "../../Assests/noumarmite.png";
import mauritiushealthtravel from "../../Assests/mauritiushealthtravel.png";
import mauritiustraveltour from "../../Assests/mauritiustraveltour.png";
import Footer from "./Footer";
import ServiceCards from "./ServiceCards";
import WorkTogether from "./WorkTogether";
import Navbar from "./Navbar";

// Replace this value with the BIM Africa WhatsApp number in international format.
// Example format only: 2305XXXXXXXX (digits only, no +, spaces or brackets).
const WHATSAPP_NUMBER = "REPLACE_WITH_BIM_AFRICA_WHATSAPP_NUMBER";
const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const heroSlides = [
  {
    eyebrow: "WEBSITE DEVELOPMENT · CYBERSECURITY · DIGITAL SUPPORT",
    heading: "Digital Platforms That Generate Clients and Grow Your Business in Mauritius.",
    description:
      "We design, build and manage secure, high-performance websites and digital platforms that attract the right clients, generate quality leads and help your business grow.",
    benefits: ["Attract potential customers", "Turn visits into enquiries", "Support online sales"],
    cta: "Explore Website Services",
    href: "/service",
  },
  {
    eyebrow: "CYBERSECURITY · WEBSITE PROTECTION",
    heading: "Cybersecurity Services That Help Protect Your Business in Mauritius.",
    description:
      "We help businesses identify website weaknesses, strengthen security and respond to technical threats, reducing the risk of compromised websites, lost data and avoidable downtime.",
    benefits: ["Identify security weaknesses", "Reduce digital risks", "Keep services available"],
    cta: "Explore Cybersecurity",
    href: "/service",
  },
  {
    eyebrow: "WEBSITE MAINTENANCE · DIGITAL SUPPORT",
    heading: "Website Maintenance and Digital Support for Businesses in Mauritius.",
    description:
      "From website updates and troubleshooting to ongoing technical assistance, BIM Africa helps businesses keep their digital platforms maintained without handling every technical task in-house.",
    benefits: ["Keep websites updated", "Resolve technical issues", "Free up internal time"],
    cta: "Explore Digital Support",
    href: "/service",
  },
];

const clientProjects = [
  { name: "NouMarmite", image: noumarmite, href: "/CaseStudy1", alt: "NouMarmite website project" },
  { name: "Mauritius Health Travel", image: mauritiushealthtravel, href: "/CaseStudy2", alt: "Mauritius Health Travel website project" },
  { name: "Mauritius Travel & Tour", image: mauritiustraveltour, href: "/CaseStudy3", alt: "Mauritius Travel and Tour website project" },
];

const faqs = [
  {
    question: "What services does BIM Africa provide in Mauritius?",
    answer:
      "BIM Africa provides website design and development, e-commerce and business platform development, cybersecurity and website protection, website maintenance, and ongoing digital support for businesses in Mauritius.",
  },
  {
    question: "Can BIM Africa build a website that generates business enquiries?",
    answer:
      "Yes. BIM Africa can develop business websites and landing pages with clear service information, enquiry forms and contact pathways. These features help visitors understand what a business offers and make it easier for interested prospects to get in touch. Results depend on the offer, audience, traffic and follow-up process.",
  },
  {
    question: "Does BIM Africa develop e-commerce and custom business platforms?",
    answer:
      "BIM Africa can develop e-commerce websites and tailored digital platforms based on a business's requirements. Projects may include product catalogues, online enquiries, booking workflows and other features agreed during project scoping.",
  },
  {
    question: "Can BIM Africa secure and maintain an existing website?",
    answer:
      "Yes. BIM Africa offers website security, maintenance, updates and technical troubleshooting. The appropriate support depends on the website platform, its current condition and the level of ongoing assistance required.",
  },
  {
    question: "Does BIM Africa work with businesses outside Mauritius?",
    answer:
      "BIM Africa is based in Mauritius and also works with international markets, including Luxembourg. Contact the team to discuss your location, project requirements and support needs.",
  },
  {
    question: "How can I request a website development quotation?",
    answer:
      "Use the BIM Africa Instant Website Quotation Tool to enter your business details and website requirements. It provides an initial estimate to help you plan your project. A final quotation may depend on the confirmed scope and functionality.",
  },
];

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BIM Africa",
  url: "https://bim.africa/",
  description:
    "BIM Africa provides website development, e-commerce and business platforms, cybersecurity, website maintenance and digital support for businesses in Mauritius and international markets.",
  areaServed: [
    { "@type": "Country", name: "Mauritius" },
    { "@type": "Country", name: "Luxembourg" },
  ],
  knowsAbout: [
    "Website design and development",
    "E-commerce website development",
    "Business platforms and lead generation websites",
    "Cybersecurity and website protection",
    "Website maintenance",
    "Digital support",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function ServicesPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const storiesRef = useRef<HTMLDivElement>(null);
  const active = heroSlides[activeSlide];

  const moveStories = (direction: "left" | "right") => {
    if (!storiesRef.current) return;
    storiesRef.current.scrollBy({
      left: direction === "right" ? storiesRef.current.clientWidth * 0.82 : -storiesRef.current.clientWidth * 0.82,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{
        backgroundImage: `url(${logo.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Navbar />
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

        <style>{`
          .story-slider { scrollbar-width: none; }
          .story-slider::-webkit-scrollbar { display: none; }
          @keyframes heroSlideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
          .hero-slide-content { animation: heroSlideIn 320ms ease-out; }
          @media (prefers-reduced-motion: reduce) { .hero-slide-content { animation: none; } }
        `}</style>

        {/* HERO SLIDER: closely follows the approved BIM Africa visual mockup */}
        <section
          aria-label="BIM Africa website development, cybersecurity and digital support"
          className="relative overflow-hidden pt-8 pb-0 sm:pt-12 lg:pt-14"
        >
          {/* Subtle red diagonal brand accents behind the founder photograph */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] overflow-hidden lg:block" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(130,10,5,0.38),transparent_56%),linear-gradient(90deg,transparent,rgba(12,4,4,0.55))]" />
            <div className="absolute -right-10 top-[-12%] h-[125%] w-[29%] -skew-x-[27deg] bg-[#ed160b]" />
            <div className="absolute right-[23%] top-[-12%] h-[125%] w-[9%] -skew-x-[27deg] bg-[#7d1008]/80" />
            <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-[#050505] to-transparent" />
          </div>

          <div className="relative mx-auto w-full max-w-[1240px] px-6 md:px-10">
            <div className="relative grid min-h-[390px] items-center gap-3 lg:min-h-[440px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-0">
              {/* Slide text: left aligned like the approved design */}
              <div className="relative z-10 max-w-[620px] py-5 text-left sm:py-8 lg:py-10">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#ff1f00] sm:text-xs">
                  {active.eyebrow}
                </p>
                <div key={activeSlide} className="hero-slide-content" aria-live="polite" aria-atomic="true">
                  <h1 id="homepage-heading" className="max-w-[610px] text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px] xl:text-[49px]">
                    {active.heading}
                  </h1>
                  <p className="mt-4 max-w-[570px] text-[13px] leading-[1.55] text-white/85 sm:text-[15px] sm:leading-6">
                    {active.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappLink("Hello BIM Africa, I visited your website and would like to discuss a digital solution for my business.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black sm:px-7"
                  >
                    <MessageCircle size={16} /> Discuss Your Project
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:border-[#ff1f00] hover:text-[#ff1f00] sm:px-7"
                  >
                    Get a Quote <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Existing Rahul photograph: no framed card, integrated into the hero */}
              <div className="relative mx-auto flex h-[300px] w-full max-w-[570px] items-center justify-center sm:h-[370px] lg:mt-0 lg:h-[440px] lg:max-w-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_50%,rgba(255,31,0,0.20),transparent_58%)]" />
                <div className="absolute right-[8%] top-0 h-full w-[43%] -skew-x-[25deg] bg-[#ed160b]" aria-hidden="true" />
                <div className="absolute right-[39%] top-0 h-full w-[12%] -skew-x-[25deg] bg-[#6f1009]/75" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505] to-transparent" aria-hidden="true" />
                <Image
                  src={man}
                  alt="Rahul Mohabir of BIM Africa, a Mauritius-based website development, cybersecurity and digital support company"
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 48px), 570px"
                  className="z-10 object-contain object-center"
                  priority
                  fetchPriority="high"
                />
              </div>

              {/* Slider arrows sit at the outer edges of the hero, not around the photo */}
              <button
                type="button"
                onClick={() => setActiveSlide((activeSlide + heroSlides.length - 1) % heroSlides.length)}
                aria-label="Previous hero slide"
                className="absolute left-0 top-[46%] z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/35 bg-black/60 text-white transition hover:border-[#ff1f00] hover:text-[#ff1f00] sm:flex lg:left-[-22px]"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}
                aria-label="Next hero slide"
                className="absolute right-0 top-[46%] z-20 hidden h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-white/35 bg-black/60 text-white transition hover:border-[#ff1f00] hover:text-[#ff1f00] sm:flex lg:right-[-22px]"
              >
                <ChevronRight size={22} />
              </button>

              {/* Pagination dots centred below the complete hero */}
              <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 lg:bottom-3">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.eyebrow}
                    type="button"
                    aria-label={`Show slide ${index + 1}: ${slide.eyebrow.toLowerCase()}`}
                    aria-pressed={activeSlide === index}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${activeSlide === index ? "w-2.5 bg-[#ff1f00]" : "w-2.5 bg-white/45 hover:bg-white/80"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Four outcome points: one continuous strip directly below the hero */}
          <div className="relative z-20 mx-auto mt-7 w-full max-w-[1240px] border-y border-white/15 bg-[#050505] px-6 py-5 md:px-10 lg:mt-3 lg:py-6">
            <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4 sm:gap-5">
              <div className="relative z-10 flex min-h-[58px] min-w-0 items-center gap-3 bg-[#050505] py-2 sm:border-r sm:border-white/20 sm:pr-4">
                <TrendingUp aria-hidden="true" className="h-7 w-7 shrink-0 text-[#ff1f00]" />
                <span className="relative z-10 block whitespace-normal text-[13px] font-semibold leading-[1.35] text-white opacity-100 sm:text-sm">Generate<br />More Leads</span>
              </div>
              <div className="relative z-10 flex min-h-[58px] min-w-0 items-center gap-3 bg-[#050505] py-2 sm:border-r sm:border-white/20 sm:pr-4">
                <Target aria-hidden="true" className="h-7 w-7 shrink-0 text-[#ff1f00]" />
                <span className="relative z-10 block whitespace-normal text-[13px] font-semibold leading-[1.35] text-white opacity-100 sm:text-sm">Attract the<br />Right Clients</span>
              </div>
              <div className="relative z-10 flex min-h-[58px] min-w-0 items-center gap-3 bg-[#050505] py-2 sm:border-r sm:border-white/20 sm:pr-4">
                <ShieldCheck aria-hidden="true" className="h-7 w-7 shrink-0 text-[#ff1f00]" />
                <span className="relative z-10 block whitespace-normal text-[13px] font-semibold leading-[1.35] text-white opacity-100 sm:text-sm">Keep Your<br />Business Secure</span>
              </div>
              <div className="relative z-10 flex min-h-[58px] min-w-0 items-center gap-3 bg-[#050505] py-2">
                <Headset aria-hidden="true" className="h-7 w-7 shrink-0 text-[#ff1f00]" />
                <span className="relative z-10 block whitespace-normal text-[13px] font-semibold leading-[1.35] text-white opacity-100 sm:text-sm">Keep Your<br />Business Running</span>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES: retain the existing service cards and their component */}
        <section aria-labelledby="services-heading" className="py-9 sm:py-14">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-6 flex items-end justify-between gap-4 px-6 sm:mb-8 md:px-10">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#ff1f00]">What we offer businesses</p>
                <h2 id="services-heading" className="text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
                  <span className="text-[#ff1f00]">Build. Protect. Support.</span><br />Our Services
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
                  From customer-facing websites and online sales platforms to website security and technical maintenance, BIM Africa helps businesses build and manage the digital tools they rely on.
                </p>
              </div>
              <Link href="/service" className="hidden sm:inline-block">
                <span className="inline-flex whitespace-nowrap rounded-full bg-[#333333] px-8 py-3 text-sm text-white transition hover:border hover:border-[#ff1f00]">View All Services</span>
              </Link>
            </div>
            <ServiceCards />
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappLink("Hello BIM Africa, I would like to discuss your website development, cybersecurity or digital support services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d]"
              >
                <MessageCircle size={17} /> Discuss a Service
              </a>
            </div>
            <div className="mt-6 flex justify-center sm:hidden">
              <Link href="/service" className="rounded-full bg-[#333333] px-8 py-3 text-sm text-white">View All Services</Link>
            </div>
          </div>
        </section>

        {/* CLIENT LOGOS: clickable project/client marks, ready to extend as the portfolio grows */}
        <section aria-labelledby="clients-heading" className="mx-auto w-full max-w-[1200px] border-t border-white/10 px-6 py-9 sm:py-14 md:px-10">
          <div className="text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#ff1f00]">Our clients & projects</p>
            <h2 id="clients-heading" className="text-xl font-semibold text-white sm:text-2xl">Trusted by Businesses and Built for Real Projects</h2>
            <p className="mt-2 text-sm text-white/65">Explore selected businesses and digital projects associated with BIM Africa.</p>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button type="button" onClick={() => document.getElementById("client-logo-track")?.scrollBy({ left: -280, behavior: "smooth" })} aria-label="Scroll client logos left" className="hidden rounded-full border border-white/20 p-2.5 text-white transition hover:border-[#ff1f00] hover:text-[#ff1f00] sm:flex"><ChevronLeft size={19} /></button>
            <div id="client-logo-track" className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {clientProjects.map((project) => (
                <Link key={project.name} href={project.href} aria-label={`View ${project.name} project`} className="flex min-h-[92px] min-w-[190px] flex-1 snap-start items-center justify-center rounded-xl border border-white/10 bg-black/35 p-5 transition hover:border-[#ff1f00]/70 hover:bg-black/55">
                  <Image src={project.image} alt={project.alt} className="max-h-14 w-auto max-w-full object-contain" />
                </Link>
              ))}
            </div>
            <button type="button" onClick={() => document.getElementById("client-logo-track")?.scrollBy({ left: 280, behavior: "smooth" })} aria-label="Scroll client logos right" className="hidden rounded-full border border-white/20 p-2.5 text-white transition hover:border-[#ff1f00] hover:text-[#ff1f00] sm:flex"><ChevronRight size={19} /></button>
          </div>
          <p className="mt-4 text-center text-xs text-white/45">Select a logo to explore its project. Additional client logos and website links can be added to this section.</p>
          <div className="mt-7 text-center">
            <a href={whatsappLink("Hello BIM Africa, I viewed your client projects and would like to discuss a project for my business.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
              <MessageCircle size={16} /> Discuss a Project Like These
            </a>
          </div>
        </section>

        {/* CUSTOMER STORIES: original card appearance retained, placed after services and shown as a slider */}
        <section aria-labelledby="stories-heading" className="mx-auto w-full max-w-[1200px] border-t border-white/10 px-6 py-9 sm:py-14 md:px-10">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#ff1f00]">Selected projects</p>
              <h2 id="stories-heading" className="text-3xl font-medium text-white sm:text-4xl">Customer <span className="text-[#ff1f00]">Stories</span></h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">See how BIM Africa develops websites and digital platforms for businesses in food, healthcare, tourism and other industries.</p>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => moveStories("left")} aria-label="Scroll customer stories left" className="rounded-full border border-white/20 p-3 transition hover:border-[#ff1f00] hover:text-[#ff1f00]"><ChevronLeft size={18} /></button>
              <button type="button" onClick={() => moveStories("right")} aria-label="Scroll customer stories right" className="rounded-full border border-white/20 p-3 transition hover:border-[#ff1f00] hover:text-[#ff1f00]"><ChevronRight size={18} /></button>
            </div>
          </div>
          <div ref={storiesRef} className="story-slider flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3">
            <article className="flex w-[86%] shrink-0 snap-start flex-col rounded-[24px] border border-[#ff1f00]/80 bg-black/40 p-6 transition hover:bg-black/60 sm:w-[48%] lg:w-[calc(33.333%-14px)]">
              <p className="mb-4 text-xl text-[#ff1f00]">Food &amp; Beverages</p>
              <p className="mb-4 text-sm text-white">NouMarmite</p>
              <div className="mb-4 h-14 w-14"><Image src={noumarmite} alt="NouMarmite logo" className="h-14 w-14 object-contain" /></div>
              <p className="flex-1 text-sm leading-6 text-white/85">Mauritius&apos; first Creole-language snack website, bringing local flavours and culture online.</p>
              <Link href="/CaseStudy1" className="mt-6 inline-flex items-center gap-2 text-sm text-white underline underline-offset-4 decoration-white/60 hover:text-[#ff1f00]">Read the Story <ArrowRight size={16} /></Link>
            </article>
            <article className="flex w-[86%] shrink-0 snap-start flex-col rounded-[24px] border border-[#ff1f00]/80 bg-black/40 p-6 transition hover:bg-black/60 sm:w-[48%] lg:w-[calc(33.333%-14px)]">
              <p className="mb-4 text-xl text-[#ff1f00]">Health &amp; Medical</p>
              <p className="mb-4 text-sm text-white">Mauritius Health Travel</p>
              <div className="mb-4 h-14 w-14"><Image src={mauritiushealthtravel} alt="Mauritius Health Travel logo" className="h-14 w-14 object-contain" /></div>
              <p className="flex-1 text-sm leading-6 text-white/85">Connecting patients with medical providers through an accessible, purpose-built healthcare travel platform.</p>
              <Link href="/CaseStudy2" className="mt-6 inline-flex items-center gap-2 text-sm text-white underline underline-offset-4 decoration-white/60 hover:text-[#ff1f00]">Read the Story <ArrowRight size={16} /></Link>
            </article>
            <article className="flex w-[86%] shrink-0 snap-start flex-col rounded-[24px] border border-[#ff1f00]/80 bg-black/40 p-6 transition hover:bg-black/60 sm:w-[48%] lg:w-[calc(33.333%-14px)]">
              <p className="mb-4 text-xl text-[#ff1f00]">Travel &amp; Tourism</p>
              <p className="mb-4 text-sm text-white">Mauritius Travel &amp; Tour</p>
              <div className="mb-4 h-14 w-14"><Image src={mauritiustraveltour} alt="Mauritius Travel and Tour logo" className="h-14 w-14 object-contain" /></div>
              <p className="flex-1 text-sm leading-6 text-white/85">A modern tourism website built with Next.js to present tour services and help visitors make enquiries.</p>
              <Link href="/CaseStudy3" className="mt-6 inline-flex items-center gap-2 text-sm text-white underline underline-offset-4 decoration-white/60 hover:text-[#ff1f00]">Read the Story <ArrowRight size={16} /></Link>
            </article>
          </div>
          <p className="mt-3 text-xs text-white/45">Swipe or use the arrows to explore more projects. Add new story cards as further projects are completed.</p>
          <div className="mt-7">
            <a href={whatsappLink("Hello BIM Africa, I viewed your customer stories and would like to discuss a similar project.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
              <MessageCircle size={16} /> Discuss a Similar Project
            </a>
          </div>
        </section>

        {/* BUSINESS BENEFITS: practical business outcomes in a spacious four-column layout */}
        <section aria-labelledby="benefits-heading" className="mx-auto w-full max-w-[1200px] border-t border-white/10 px-6 py-9 sm:py-14 md:px-10">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#ff1f00]">More than a website</p>
            <h2 id="benefits-heading" className="text-3xl font-medium leading-tight text-white sm:text-4xl">How Our Digital Platforms <span className="text-[#ff1f00]">Benefit Your Business</span></h2>
            <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">Give customers a clearer way to discover your business, understand your services and take action, while keeping the technology behind your business secure and supported.</p>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="flex gap-4 border-white/15 sm:border-r sm:pr-5"><Target className="mt-1 h-7 w-7 shrink-0 text-[#ff1f00]" /><div><h3 className="font-semibold text-white">Generate More Enquiries</h3><p className="mt-2 text-sm leading-6 text-white/70">Present your services clearly and give potential customers direct ways to request information, book or contact your team.</p></div></div>
            <div className="flex gap-4 border-white/15 lg:border-r lg:pr-5"><TrendingUp className="mt-1 h-7 w-7 shrink-0 text-[#ff1f00]" /><div><h3 className="font-semibold text-white">Support Sales Opportunities</h3><p className="mt-2 text-sm leading-6 text-white/70">Use product pages, service pages and focused landing pages to help turn relevant website visits into qualified sales conversations.</p></div></div>
            <div className="flex gap-4 border-white/15 sm:border-r sm:pr-5 lg:border-r-0"><ShieldCheck className="mt-1 h-7 w-7 shrink-0 text-[#ff1f00]" /><div><h3 className="font-semibold text-white">Protect Your Digital Assets</h3><p className="mt-2 text-sm leading-6 text-white/70">Address website vulnerabilities and apply suitable security measures to reduce exposure to compromised sites and avoidable disruption.</p></div></div>
            <div className="flex gap-4"><Headset className="mt-1 h-7 w-7 shrink-0 text-[#ff1f00]" /><div><h3 className="font-semibold text-white">Keep Operations Moving</h3><p className="mt-2 text-sm leading-6 text-white/70">Get help with website updates, troubleshooting and maintenance without having to manage every technical task internally.</p></div></div>
          </div>
          <div className="mt-8">
            <a href={whatsappLink("Hello BIM Africa, I would like to discuss how your services could help my business generate enquiries, improve sales or protect its website.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
              <MessageCircle size={16} /> Discuss Your Business Goals
            </a>
          </div>
        </section>

        {/* BUSINESS PLATFORMS: replaces the geographic map with tangible solutions */}
        <section aria-labelledby="platforms-heading" className="mx-auto w-full max-w-[1200px] border-t border-white/10 px-6 py-9 sm:py-14 md:px-10">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#ff1f00]">More than a standard business website</p>
            <h2 id="platforms-heading" className="text-3xl font-medium leading-tight text-white sm:text-4xl">
              Digital Platforms Designed Around <span className="text-[#ff1f00]">Your Business Goals</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
              BIM Africa develops customer-facing websites and business platforms that make it easier to attract enquiries, accept bookings, present products and support online sales. Each solution is scoped around how your business serves customers and generates revenue.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-black/35 p-6 transition hover:border-[#ff1f00]/70">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff1f00]/10 text-[#ff1f00]">
                <Code2 size={25} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">Lead Generation Websites</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/70">
                Business websites and landing pages with clear service information, enquiry forms and WhatsApp contact options, helping potential customers understand your offer and take the next step.
              </p>
              <p className="mt-4 text-sm font-medium text-white">Business benefit: Make it easier to generate and capture enquiries.</p>
              <a href={whatsappLink("Hello BIM Africa, I am interested in a lead generation website for my business.")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
                Discuss this platform <ArrowRight size={16} />
              </a>
            </article>

            <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-black/35 p-6 transition hover:border-[#ff1f00]/70">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff1f00]/10 text-[#ff1f00]">
                <CalendarDays size={25} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">Booking & Customer Platforms</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/70">
                Booking requests, appointment workflows and customer enquiry systems that organise incoming requests and give customers a straightforward way to request your services.
              </p>
              <p className="mt-4 text-sm font-medium text-white">Business benefit: Simplify customer requests and booking enquiries.</p>
              <a href={whatsappLink("Hello BIM Africa, I would like to discuss a booking or customer platform for my business.")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
                Discuss this platform <ArrowRight size={16} />
              </a>
            </article>

            <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-black/35 p-6 transition hover:border-[#ff1f00]/70">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff1f00]/10 text-[#ff1f00]">
                <ShoppingCart size={25} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">E-commerce & Business Platforms</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/70">
                Online stores, searchable product catalogues, quotation workflows and custom business applications designed around the way your company sells products or manages customer requests.
              </p>
              <p className="mt-4 text-sm font-medium text-white">Business benefit: Support online sales, product discovery and customer enquiries.</p>
              <a href={whatsappLink("Hello BIM Africa, I would like to discuss an e-commerce or custom business platform.")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
                Discuss this platform <ArrowRight size={16} />
              </a>
            </article>
          </div>
          <div className="mt-8">
            <a href={whatsappLink("Hello BIM Africa, I would like to discuss a digital platform that can help my business attract customers and manage enquiries.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
              <MessageCircle size={17} /> Discuss Your Business Platform
            </a>
          </div>
        </section>

        {/* EXISTING INSTANT WEBSITE QUOTATION SECTION: design and layout retained */}
        <section className="relative mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-700 bg-black/30 px-3 py-1.5 sm:mb-6 sm:px-4 sm:py-2">
            <Clock className="h-4 w-4 text-[#ff1f00]" />
            <span className="text-xs text-white sm:text-sm">Get a quote in 2 minutes</span>
          </div>
          <style>{`
            @keyframes fastBlink { 0%,100%{opacity:1;} 50%{opacity:0;} }
            @keyframes slowBlink { 0%,100%{opacity:1;} 50%{opacity:0;} }
            .fast-blink{animation:fastBlink 1.5s infinite;}
            .slow-blink{animation:slowBlink 5s infinite;}
          `}</style>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-1">
              <h2 className="qs-heading text-4xl font-medium leading-tight sm:text-5xl md:text-6xl"><span className="text-[#ff1f00]">Instant</span> Website <br /> Quotation Tool</h2>
              <p className="qs-sub mt-4 max-w-2xl text-base text-white/90 sm:mt-6 sm:text-lg">Know what your website could cost before you get started. Get a clear, upfront estimate in under 2 minutes, based on your requirements.</p>
              <div className="mt-6 grid max-w-2xl grid-cols-1 gap-3 xs:grid-cols-2 sm:mt-8 sm:grid-cols-3 sm:gap-4">
                {[
                  { Icon: ShieldCheck, label: "SSL Encrypted" },
                  { Icon: Shield, label: "GDPR Compliant" },
                  { Icon: Globe, label: "Trusted Worldwide" },
                ].map(({ Icon, label }) => (
                  <div key={label} className="qs-chip flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-4 sm:px-6 sm:py-5"><Icon className="h-5 w-5 text-red-500" /><span className="text-sm text-white/90">{label}</span></div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-white/90 sm:mt-8 sm:gap-6">
                {["Basic Information", "Website Specifications", "Final Quote"].map((step, index, arr) => (
                  <div key={step} className="flex items-center gap-2 sm:gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs sm:h-9 sm:w-9 sm:text-sm">{index + 1}</div><span className="text-xs sm:text-sm">{step}</span>{index < arr.length - 1 && <ChevronRight className="h-4 w-4 text-white/40" />}</div>
                ))}
              </div>
              <div className="relative mt-10 lg:hidden"><div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-black/40 to-black/10 p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:rounded-[28px] sm:p-3"><div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"><Image src={quote} alt="Preview of the BIM Africa Instant Website Quotation Tool" fill sizes="(max-width: 1023px) calc(100vw - 48px), 550px" className="object-contain object-center" /></div></div></div>
              <a href="https://quotation.bim.africa/" target="_blank" rel="noopener noreferrer" className="mt-6 block text-center sm:mt-8 lg:text-left"><span className="qs-btn inline-flex items-center gap-3 rounded-full bg-[#d92300] px-5 py-3 text-white transition-all hover:scale-105 hover:bg-red-700 sm:px-6 sm:py-4">Get Your Quote in 2 Minutes <ArrowRight size={16} /></span></a>
            </div>
            <div className="relative order-2 hidden lg:block"><div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-black/40 to-black/10 p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:rounded-[28px] sm:p-3 md:p-5"><div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"><Image src={quote} alt="Preview of the BIM Africa Instant Website Quotation Tool" fill sizes="(max-width: 1023px) calc(100vw - 48px), 550px" className="object-contain object-center" /></div></div><span className="fast-blink pointer-events-none absolute -right-3 -top-3 z-20 hidden h-8 w-8 rounded-full bg-red-600 shadow-[0_0_40px_rgba(255,31,0,0.55)] md:block" /><span className="slow-blink pointer-events-none absolute -bottom-3 -left-1 z-20 hidden h-6 w-6 rounded-full bg-red-600 shadow-[0_0_40px_rgba(255,31,0,0.55)] md:block" /></div>
          </div>
          <div className="mt-5 text-center lg:text-left">
            <a href={whatsappLink("Hello BIM Africa, I have a question about a website quotation or project requirements.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
              <MessageCircle size={16} /> Prefer to discuss your requirements on WhatsApp?
            </a>
          </div>
        </section>

        {/* FAQ: concise answers written for customers and search/answer engines */}
        <section aria-labelledby="faq-heading" className="mx-auto grid w-full max-w-[1200px] gap-8 px-6 py-9 sm:py-14 md:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#ff1f00]">Helpful information</p>
            <h2 id="faq-heading" className="text-3xl font-medium text-white sm:text-4xl">Frequently Asked <span className="text-[#ff1f00]">Questions</span></h2>
            <p className="mt-4 text-sm leading-7 text-white/70">Clear answers about BIM Africa&apos;s website development, cybersecurity, maintenance and digital support services in Mauritius.</p>
          </div>
          <div className="divide-y divide-white/10 rounded-xl border-y border-white/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white marker:content-none sm:text-base">{faq.question}<ChevronRight className="h-5 w-5 shrink-0 text-[#ff1f00] transition group-open:rotate-90" /></summary>
                <p className="mt-3 pr-6 text-sm leading-7 text-white/70">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 lg:col-start-2">
            <a href={whatsappLink("Hello BIM Africa, I have a question about your services.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ed160b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9180d] focus:outline-none focus:ring-2 focus:ring-[#ff1f00] focus:ring-offset-2 focus:ring-offset-black">
              <MessageCircle size={16} /> Ask Us on WhatsApp
            </a>
          </div>
        </section>

        {/* Keep existing Let's Work Together design */}
        <WorkTogether />
      </main>
      <Footer />
    </div>
  );
}
