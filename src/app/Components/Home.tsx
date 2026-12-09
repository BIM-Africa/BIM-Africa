import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  ShieldCheck,
  Globe,
  Code2,
  Shield,
  Headset,
} from "lucide-react";

import quote from "../../Assests/quoteimg.jpeg";
import logo from "../../Assests/srv.svg";
import man from "../../Assests/bim-africa-rahul-mohabir.jpg";
import noumarmite from "../../Assests/noumarmite.png";
import mauritiushealthtravel from "../../Assests/mauritiushealthtravel.png";
import mauritiustraveltour from "../../Assests/mauritiustraveltour.png";

import Footer from "./Footer";
import ServiceCards from "./ServiceCards";
import Map from "./Map";
import WorkTogether from "./WorkTogether";
import Navbar from "./Navbar";

/*
  SEO NOTE:
  This metadata export is suitable when this file is a Next.js App Router
  page/server component. If this component is imported by another page,
  move the metadata export into that route's page.tsx.
*/
export const metadata = {
  title:
    "Website Design, Cybersecurity & Digital Support in Mauritius | BIM Africa",
  description:
    "BIM Africa helps businesses in Mauritius with professional website design and development, cybersecurity, website maintenance and reliable digital support.",
  keywords: [
    "website design Mauritius",
    "web development Mauritius",
    "website development company Mauritius",
    "cybersecurity Mauritius",
    "website maintenance Mauritius",
    "digital support Mauritius",
    "business website Mauritius",
    "BIM Africa",
  ],
  alternates: {
    canonical: "https://bim.africa/",
  },
  openGraph: {
    title:
      "BIM Africa | Website Development, Cybersecurity & Digital Support",
    description:
      "Build your website, protect your digital presence and get dependable technical support with BIM Africa in Mauritius.",
    url: "https://bim.africa/",
    siteName: "BIM Africa",
    type: "website",
    locale: "en_MU",
  },
};

const services = [
  {
    title: "Website Design & Development",
    description:
      "Professional, responsive websites designed to present your business clearly, build trust and turn visitors into enquiries.",
    icon: Code2,
    href: "/service",
  },
  {
    title: "Cybersecurity & Website Protection",
    description:
      "Practical security support to help protect your website, business systems and digital assets.",
    icon: Shield,
    href: "/service",
  },
  {
    title: "Website Maintenance & Digital Support",
    description:
      "Ongoing website updates, troubleshooting and technical support to keep your digital operations running smoothly.",
    icon: Headset,
    href: "/service",
  },
];

const faqs = [
  {
    question: "What services does BIM Africa provide?",
    answer:
      "BIM Africa provides website design and development, cybersecurity and website protection, website maintenance, and digital support for businesses.",
  },
  {
    question: "Does BIM Africa provide website design in Mauritius?",
    answer:
      "Yes. BIM Africa is based in Mauritius and provides website design and development services for businesses that need a professional online presence.",
  },
  {
    question: "Can BIM Africa maintain an existing website?",
    answer:
      "Yes. BIM Africa can assist businesses with website maintenance, updates, troubleshooting and ongoing technical support. Contact the team to discuss your website and its requirements.",
  },
  {
    question: "How can I get a website quotation?",
    answer:
      "You can use the BIM Africa Instant Website Quotation Tool to provide your requirements and receive an initial estimate. The tool is available at quotation.bim.africa.",
  },
];

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "BIM Africa",
  url: "https://bim.africa/",
  description:
    "BIM Africa provides website design and development, cybersecurity, website maintenance and digital support for businesses in Mauritius.",
  areaServed: {
    "@type": "Country",
    name: "Mauritius",
  },
  knowsAbout: [
    "Website design",
    "Website development",
    "Cybersecurity",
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
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ServicesPage() {
  return (
    <div
      className="min-h-screen bg-[#050505] text-white"
      style={{
        backgroundImage: `url(${logo.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Navbar />

      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        {/* HERO */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 md:px-10 lg:grid-cols-2 lg:gap-14">
            <div className="mx-auto text-center lg:mx-0 lg:text-left">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff1f00]">
                Digital solutions for businesses in Mauritius
              </p>

              <h1
                id="hero-heading"
                className="text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
              >
                Websites, Cybersecurity
                <span className="text-[#ff1f00]"> & Digital Support.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg lg:mx-0">
                BIM Africa helps businesses in Mauritius build professional
                websites, protect their digital presence and get dependable
                technical support. One partner for the digital services your
                business needs.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/service"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff1f00] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Explore Our Services <ArrowRight size={17} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#ff1f00] hover:text-[#ff1f00]"
                >
                  Talk to BIM Africa
                </Link>
              </div>

              <p className="mt-5 text-xs text-white/50">
                Based in Mauritius · Supporting businesses with practical
                digital solutions
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl">
                <div className="relative aspect-[16/12]">
                  <Image
                    src={man}
                    alt="Rahul Mohabir, founder of BIM Africa in Mauritius"
                    fill
                    sizes="(max-width: 1023px) 90vw, 520px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES: state clearly what the company sells */}
        <section
          aria-labelledby="services-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff1f00]">
                What we do
              </p>
              <h2
                id="services-heading"
                className="text-3xl font-semibold leading-tight sm:text-4xl"
              >
                Build. Protect. Support.
                <span className="block text-white/65">
                  The digital services your business needs.
                </span>
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/70">
                From launching a new business website to securing and
                maintaining an existing one, BIM Africa provides practical
                digital services under one roof.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {services.map(({ title, description, icon: Icon, href }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-white/10 bg-black/45 p-6 transition hover:border-[#ff1f00]/70"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff1f00]/10 text-[#ff1f00]">
                    <Icon size={25} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">
                    {description}
                  </p>
                  <Link
                    href={href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition hover:text-[#ff1f00]"
                  >
                    Learn more <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <ServiceCards />
            </div>
          </div>
        </section>

        {/* CUSTOMER WORK / CASE STUDIES */}
        <section
          aria-labelledby="work-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff1f00]">
                Selected work
              </p>
              <h2
                id="work-heading"
                className="text-3xl font-semibold leading-tight sm:text-4xl"
              >
                Digital projects built for real businesses.
              </h2>
              <p className="mt-4 leading-7 text-white/70">
                Explore examples of websites and digital platforms delivered
                for businesses across different industries.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl border border-white/10 bg-black/45 p-6 transition hover:border-[#ff1f00]/70">
                <p className="mb-3 text-sm font-semibold text-[#ff1f00]">
                  Food & Beverages
                </p>
                <div className="mb-4 flex h-14 w-14 items-center">
                  <Image
                    src={noumarmite}
                    alt="NouMarmite brand logo"
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold">NouMarmite</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  A Creole-language food website bringing local flavours and
                  Mauritian culture online.
                </p>
                <Link
                  href="/CaseStudy1"
                  className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-[#ff1f00]"
                >
                  Read the case study <ArrowRight size={16} />
                </Link>
              </article>

              <article className="rounded-2xl border border-white/10 bg-black/45 p-6 transition hover:border-[#ff1f00]/70">
                <p className="mb-3 text-sm font-semibold text-[#ff1f00]">
                  Health & Medical
                </p>
                <div className="mb-4 flex h-14 w-14 items-center">
                  <Image
                    src={mauritiushealthtravel}
                    alt="Mauritius Health Travel brand logo"
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold">
                  Mauritius Health Travel
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  A purpose-built digital platform connecting patients with
                  medical travel information and providers.
                </p>
                <Link
                  href="/CaseStudy2"
                  className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-[#ff1f00]"
                >
                  Read the case study <ArrowRight size={16} />
                </Link>
              </article>

              <article className="rounded-2xl border border-white/10 bg-black/45 p-6 transition hover:border-[#ff1f00]/70">
                <p className="mb-3 text-sm font-semibold text-[#ff1f00]">
                  Travel & Tourism
                </p>
                <div className="mb-4 flex h-14 w-14 items-center">
                  <Image
                    src={mauritiustraveltour}
                    alt="Mauritius Travel and Tour brand logo"
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold">
                  Mauritius Travel & Tour
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  A modern tourism website designed to present tour services
                  and make it easier for visitors to enquire.
                </p>
                <Link
                  href="/CaseStudy3"
                  className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-[#ff1f00]"
                >
                  Read the case study <ArrowRight size={16} />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* INSTANT QUOTATION TOOL */}
        <section
          aria-labelledby="quotation-heading"
          className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-700/70 bg-black/30 px-4 py-2">
                <Clock className="h-4 w-4 text-[#ff1f00]" />
                <span className="text-sm text-white">
                  Get an initial estimate online
                </span>
              </div>

              <h2
                id="quotation-heading"
                className="text-3xl font-semibold leading-tight sm:text-5xl"
              >
                Get a Website
                <span className="text-[#ff1f00]"> Quotation.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/70">
                Planning a new website? Use the BIM Africa Instant Website
                Quotation Tool to share your requirements and receive an
                initial cost estimate. It takes approximately two minutes.
              </p>

              <ol className="mt-7 grid gap-3 text-sm text-white/80 sm:grid-cols-3">
                {[
                  "Enter your business details",
                  "Choose your website requirements",
                  "View your estimate",
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-xs">
                      {index + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>

              <a
                href="https://quotation.bim.africa/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#ff1f00] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Get Your Website Estimate <ArrowRight size={17} />
              </a>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-3 shadow-2xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src={quote}
                  alt="BIM Africa Instant Website Quotation Tool preview"
                  fill
                  sizes="(max-width: 1023px) 90vw, 550px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ: useful concise answers for visitors and answer engines */}
        <section
          aria-labelledby="faq-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[900px] px-6 md:px-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff1f00]">
              Frequently asked questions
            </p>
            <h2
              id="faq-heading"
              className="text-3xl font-semibold sm:text-4xl"
            >
              BIM Africa FAQs
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold marker:content-none">
                    {faq.question}
                    <ChevronRight
                      className="shrink-0 text-[#ff1f00] transition group-open:rotate-90"
                      size={19}
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-white/70">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION / SERVICE AREA */}
        <section aria-label="BIM Africa service area" className="pt-4">
          <Map />
        </section>

        <WorkTogether />
      </main>

      <Footer />
    </div>
  );
}
