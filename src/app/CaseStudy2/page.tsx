"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import mauritiushealthtravel from "../../Assests/mauritiushealthtravel.png"
import {
  TrendingUp,
  Globe,
  CheckCircle,
  Star,
  MessageSquare,
} from "lucide-react";

/* Assets */
import noumarmite from "../../Assests/noumarmite.png";

import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

export default function ServicesPage() {
  return (
    <div
      className="min-h-screen text-white"
      
    >
      <Navbar />

      {/* Mobile background fix */}
      <style>{`
        @media (max-width: 640px) {
          .bg-hero { 
            background-repeat: repeat-y !important; 
            background-size: 100% auto !important; 
            background-position: top center !important; 
          }
        }
      `}</style>

      {/* ================== MAIN CONTENT ================== */}
      <main id="main-content" className="py-10">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ================== LEFT CASE STUDY ================== */}
          <article className="bg-[#191B19]/30 border border-white/6 rounded-2xl p-8 md:p-12 lg:col-span-2">

            {/* === Image + Title Row === */}
            <div className="flex items-center gap-4 mb-6">
              <Image
  src={mauritiushealthtravel}
  alt="Mauritius Health Travel"
  className="w-12 h-12 rounded-xl object-contain"
/>

              <h2 className="text-sm font-medium text-gray-300 uppercase tracking-wide">
                A case study of:{" "}
                <span className="text-[#C89B7C] font-semibold">
                  Mauritius Health Travel
                </span>
              </h2>
            </div>

            {/* === Chips Section === */}
            <div className="flex flex-wrap gap-3 mb-6">

  <span className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full">
    Industry: Travel & Hospitality
  </span>

  <span className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full">
    Service: Website Development
  </span>
  <a
  href="https://mauritiushealthtravel.bim.africa/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full"
>
  Visit Website
</a>


</div>

            {/* === MAIN TITLE === */}
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-6">
              Mauritius Health Travel Website Design & Development
            </h1>

            {/* === CONTENT === */}
            <h2 className="text-[#C89B7C] font-semibold mb-2">Client Overview</h2>
            <p className="text-white/90 mb-6">
              Mauritius Health Travel helps patients in Mauritius explore medical travel options in India. The website presents information about providers, treatments, consultations and post-treatment support.
            </p>

            <ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
              <li>Present provider, treatment and consultation information</li>
              <li>Explain the medical travel enquiry process</li>
              <li>Organise relevant information for patients in Mauritius</li>
            </ul>

            <h2 className="text-[#C89B7C] font-semibold mb-2">The Challenge</h2>
            <p className="text-white/90 mb-4">
              The website needed to explain a cross-border healthcare service clearly and give prospective patients a straightforward way to make an enquiry.
            </p>

            <ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
              <li>Showcase medical travel services and treatment information clearly</li>
              <li>Give prospective patients a way to submit enquiries</li>
              <li>Explain the role of providers and the patient journey</li>
              <li>Present privacy information alongside enquiry steps</li>
            </ul>

            <h2 className="text-[#C89B7C] font-semibold mb-2">Our Approach</h2>

            <h3 className="text-white font-semibold mb-2">Step 1 — Discovery & Strategy</h3>
            <p className="text-white/90 mb-4">
              We worked closely with Mauritius Health Travel to understand patient journeys, common questions,
              and the core value proposition of medical travel.
            </p>

            <h3 className="text-white font-semibold mb-2">Step 2 — Website Design</h3>
            <p className="text-white/90 mb-4">
              The website design organises healthcare travel information and supports a clear path from reading about services to making an enquiry.
            </p>

            <h3 className="text-white font-semibold mb-2">Step 3 — Website Development</h3>
            <p className="text-white/90 mb-4">The site was developed to present services and support patient enquiries.</p>

            <ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
              <li>Service and treatment information presented on the website</li>
              <li>Enquiry paths for prospective patients in Mauritius</li>
              <li>Page headings and content organised by topic</li>
              <li>Structure that can accommodate additional service information</li>
            </ul>

            <h2 className="text-[#C89B7C] font-semibold mb-2">The Outcome</h2>
            <p className="text-white/90 mb-4">
              The website gives Mauritius Health Travel a place to explain its medical travel services and guide prospective patients towards an enquiry.
            </p>

            <ul className="text-white/90 list-none space-y-2 mb-6">
              <li>● Clear presentation of medical travel information</li>
              <li>● Enquiry paths for prospective patients</li>
              <li>● Information for patients in Mauritius</li>
              <li>● Website structure that can support future content</li>
            </ul>

            <h3 className="text-[#C89B7C] font-semibold mb-2">Reflection</h3>
            <p className="text-white/90">
              This website design and development project focused on clear medical travel information for a Mauritius audience. BIM Africa does not provide medical advice; treatment decisions remain between patients and qualified healthcare providers.
            </p>
          </article>

          {/* ================== RIGHT SIDEBAR ================== */}
          <aside className="space-y-6">

            {/* 🔥 Consultation Box */}
            <div className="rounded-3xl bg-[#8D5638] p-6">
              <div className="mx-auto w-16 h-16 rounded-full border border-[#A96B45] flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>

              <h2 className="text-xl font-semibold text-center">Your Business Could Be Our Next Success Story.</h2>
              <p className="text-white text-center mt-2">
                Let&apos;s build a website that strengthens your brand, earns customer trust, and supports your business growth.
              </p>

              <a
                href="https://quotation.bim.africa/"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4"
              >
                <button className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#C89B7C] hover:bg-[#D8C9B5] px-5 py-3 rounded-xl font-semibold">
                  <Globe className="w-4 h-4" /> Start Your Project
                </button>
              </a>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-white" /> Tailored to Your Business
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-white" /> Built for Performance
                </div>
              </div>
            </div>

            {/* 🔥 Services List */}
            <div className="rounded-3xl bg-[#191B19]/40 border border-white/10 p-6">
              <div className="flex items-center gap-2 text-lg font-semibold mb-3">
                <Star className="w-5 h-5 text-[#C89B7C]" /> Our Services
              </div>

              <div className="space-y-4">
                {[
                  { href: "/WebsiteStrategy", title: "Website Design & Development", desc: "Business website design and development scoped to your content and goals." },
                  { href: "/CyberSecurity", title: "Website Security & Cybersecurity", desc: "Security reviews and support for website risks and incidents." },
                  { href: "/DigitalSupport", title: "Digital Support Outsourcing", desc: "Technical and administrative support for agreed business tasks." },
                ].map((srv, i) => (
                  <div key={i} className="rounded-2xl border border-white/10 p-4">
                    <Link href={srv.href} className="font-semibold hover:text-[#C89B7C]">{srv.title}</Link>
                    <p className="text-sm text-gray-300">{srv.desc}</p>
                  </div>
                ))}
              </div>

              <Link href="/service" className="mt-5 block">
                <button className="w-full inline-flex items-center justify-center gap-2 bg-[#8D5638] px-5 py-3 rounded-xl font-semibold">
                  View All Services
                </button>
              </Link>
            </div>

            {/* 🔥 Expert Advice */}
            <div className="rounded-3xl bg-[#191B19]/40 border border-white/10 p-6">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#8D5638] flex items-center justify-center mb-3">
                <MessageSquare className="w-6 h-6" />
              </div>

              <h2 className="text-lg font-semibold text-center">Let&apos;s Talk About Your Business Needs</h2>
              <p className="text-gray-300 text-center mt-1">
                Get practical advice on building, protecting, and improving the digital systems your business relies on.
              </p>

              <Link href="/contactus" className="block mt-4">
                <button className="w-full bg-white text-[#C89B7C] hover:bg-[#D8C9B5] px-5 py-3 rounded-xl font-semibold">
                  Talk to Our Team
                </button>
              </Link>
            </div>

          </aside>

        </div>
      </main>

      <Footer />
    </div>
  );
}
