"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  Globe,
  CheckCircle,
  Star,
  MessageSquare,
} from "lucide-react";

/* Assets */
import mauritiustraveltour from "../../Assests/mauritiustraveltour.png";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

export default function ServicesPage() {
  return (
    <div
      className="min-h-screen text-white"
      
    >
      <Navbar />

      <style>{`
        @media (max-width: 640px) {
          .bg-hero { background-repeat: repeat-y !important; background-size: 100% auto !important; background-position: top center !important; }
        }
      `}</style>

      <main id="main-content" className="py-10">
        {/* ⭐ 3 Column Layout (Sidebar Added) */}
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ================== LEFT SIDE ARTICLE ================== */}
          <article className="bg-[#191B19]/30 border border-white/6 rounded-2xl p-8 md:p-12 lg:col-span-2">

            {/* === Image + Title === */}
            <div className="flex items-center gap-4 mb-6">
              <Image
                src={mauritiustraveltour}
                alt="Mauritius Travel & Tour"
                className="w-12 h-12 rounded-xl object-contain"
              />

              <h2 className="text-sm font-medium text-gray-300 uppercase tracking-wide">
                A case study of:{" "}
                <span className="text-[#C89B7C] font-semibold">
                  Mauritius Travel & Tour
                </span>
              </h2>
            </div>

            {/* === Chips === */}
            <div className="flex flex-wrap gap-3 mb-6">

  <span className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full">
    Industry: Travel & Tourism
  </span>

  <span className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full">
    Service: Website Design & Development
  </span>
  <a
  href="https://mauritiustraveltour.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full"
>
  Visit Website
</a>


</div>

{/* === Your Full Written Content (unchanged) === */}
<h1 className="text-2xl md:text-3xl font-semibold text-white mb-6">
  Mauritius Travel & Tour Website Design & Development
</h1>

<h2 className="text-[#C89B7C] font-semibold mb-2">Client Overview</h2>
<p className="text-white/90 mb-6">
  Mauritius Travel & Tour is a local taxi and tour service led by Adil, a licensed taxi driver in Mauritius. The website presents airport transfers, private island tours and ways for visitors to plan a trip and contact the driver.
</p>

<h2 className="text-[#C89B7C] font-semibold mb-2">Before partnering with BIM Africa</h2>
<p className="text-white/90 mb-6">
  The website needed to help visitors understand the available transport and tour services, explore destinations across Mauritius and find clear booking information.
</p>

<h2 className="text-[#C89B7C] font-semibold mb-2">The Objective</h2>
<p className="text-white/90 mb-6">
  Design and develop a website that presents Mauritius Travel &amp; Tour&apos;s airport transfer and private tour services, answers common visitor questions and directs enquiries to Adil.
</p>

<h2 className="text-[#C89B7C] font-semibold mb-2">The Challenge</h2>
<p className="text-white/90 mb-4">
  Visitors planning transport in Mauritius need to understand what services are available and how to arrange a booking. The website needed to:
</p>

<ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
  <li>Explain airport transfers and private taxi tours</li>
  <li>Present the North, South, East and West tour options</li>
  <li>Show visitors how to plan and enquire about a trip</li>
  <li>Answer common questions about tours, transfers and booking</li>
  <li>Present Adil as the local contact for the service</li>
</ul>

<h2 className="text-[#C89B7C] font-semibold mb-2">Our Approach</h2>
<p className="text-white/90 mb-4">
  BIM Africa planned and developed the website with Next.js, organising the service information around what visitors need when choosing a taxi transfer or island tour in Mauritius.
</p>

<h3 className="text-white font-semibold mb-2">Step 1 — Strategic Planning</h3>
<p className="text-white/90 mb-4">
  We organised the site around the operator&apos;s services, destinations and direct booking process so visitors can review the options before contacting Adil.
</p>

<h3 className="text-white font-semibold mb-2">Step 2 — Experience-Driven Design</h3>
<p className="text-white/90 mb-4">
  The website design presents the operator and travel services with dedicated information about airport transfers, regional tours, booking and frequently asked questions.
</p>

<h3 className="text-white font-semibold mb-2">Step 3 — Next.js Development</h3>
<p className="text-white/90 mb-4">
  We built the website with Next.js and structured its pages around the taxi and tour information visitors are looking for.
</p>

<ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
  <li>Service information for airport transfers and private tours</li>
  <li>Regional tour options covering Mauritius</li>
  <li>Booking instructions that direct visitors to WhatsApp</li>
  <li>Frequently asked questions about tour and transfer arrangements</li>
  <li>Contact details for planning an enquiry</li>
</ul>

<p className="text-white/90 mb-6">
  The site gives visitors a direct route from reading about a service to contacting the operator about their plans.
</p>

<h2 className="text-[#C89B7C] font-semibold mb-2">Service Content &amp; Booking Information</h2>
<p className="text-white/90 mb-6">
  The website explains how visitors can arrange airport transfers and private island tours, and what information to provide when asking about a booking. This gives prospective visitors a clear starting point for planning transport around Mauritius.
</p>

<ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
  <li>Visitors can review airport transfer information.</li>
  <li>Regional tours are presented with links to tour details.</li>
  <li>Booking information directs visitors to contact Adil.</li>
</ul>

<p className="text-white/90 mb-6">
  Clear service descriptions and contact steps help visitors understand what to ask before they book.
</p>

<h2 className="text-[#C89B7C] font-semibold mb-2">The Outcome</h2>
<p className="text-white/90 mb-4">
  The live Mauritius Travel & Tour website gives the operator a place to present taxi transfers, regional tours, booking information and frequently asked questions, with WhatsApp as a direct enquiry route.
</p>

<h3 className="text-white font-semibold mb-2">Key Achievements</h3>
<ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
  <li>Dedicated website for a licensed taxi and tour service</li>
  <li>Information about airport transfers and island tours</li>
  <li>Regional tour information for visitors to Mauritius</li>
  <li>Frequently asked questions and booking guidance</li>
  <li>Website developed with Next.js</li>
</ul>

<h2 className="text-[#C89B7C] font-semibold mb-2">Reflection</h2>
<p className="text-white/90 mb-6">
  This Mauritius website development project connects practical service information with a direct enquiry path, helping travellers learn about airport transfers and private tours before contacting a local operator.
</p>

            {/* (Your remaining paragraphs and lists stay the same) */}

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
