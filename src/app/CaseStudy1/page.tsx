"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Instagram,
  Facebook,
  Linkedin as Linked,
  X,
  ArrowRight,
  TrendingUp,
  Globe,
  CheckCircle,
  Star,
  MessageSquare,
} from "lucide-react";

import logo2 from "../../Assests/newlogo.png";
import header from "../../Assests/HEADER.png";
import mobile from "../../Assests/new.jpeg";
import selected from "../../Assests/selected.png";
import nonselected from "../../Assests/nonselected.png";
import noumarmite from "../../Assests/noumarmite.png";   // <-- ADDED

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
          .bg-hero { background-repeat: repeat-y !important; background-size: 100% auto !important; background-position: top center !important; }
        }
      `}</style>

      {/* ================== MAIN CONTENT ================== */}
      <main id="main-content" className="py-10">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ================== LEFT: CASE STUDY ARTICLE ================== */}
          <article className="bg-[#191B19]/30 border border-white/6 rounded-2xl p-8 md:p-12 lg:col-span-2">

  {/* === Image + Title Row === */}
  <div className="flex items-center gap-4 mb-6">
    <Image
      src={noumarmite}
      alt="NouMarmite restaurant logo"
  className="w-12 h-12 rounded-xl object-contain"
    />

    <h2 className="text-sm font-medium text-gray-300 uppercase tracking-wide">
      A case study of:{" "}
      <span className="text-[#C89B7C] font-semibold">NouMarmite</span>
    </h2>
  </div>
            {/* === Chips Section === */}
           <div className="flex flex-wrap gap-3 mb-6">

  <span className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full">
    Industry: Food & Beverages
  </span>

  <span className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full">
    Service: Marketing & Branding
  </span>
  
  <a
  href="https://noumarmite.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center whitespace-nowrap px-4 py-2 bg-[#333333] border border-transparent hover:border-[#A96B45] text-white text-xs rounded-full"
>
  Visit Website
</a>


</div>


            {/* === MAIN TITLE (now below the chips) === */}
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-6">
              NouMarmite Website Design & Development in Mauritius
            </h1>

            {/* === ORIGINAL CONTENT BELOW (unchanged) === */}

            <h2 className="text-[#C89B7C] font-semibold mb-2">Client Overview</h2>
            <p className="text-white/90 mb-6">
              NouMarmite is a family-run restaurant in Mauritius serving Creole food. The website project brought the restaurant&apos;s local identity and food offering into a dedicated online presence.
            </p>

            <h2 className="text-[#C89B7C] font-semibold mb-2">The Challenge</h2>
            <p className="text-white/90 mb-4">
              In 2019, NouMarmite wanted a website that reflected Mauritian culture and the language its customers use.
            </p>

            <p className="text-white/90 mb-6">
              The brief called for a website written in Mauritian Creole, with clear information about the restaurant and its food.
            </p>

            <h2 className="text-[#C89B7C] font-semibold mb-2">The Solution</h2>
            <p className="text-white/90 mb-4">
              BIM Africa planned, designed and developed the NouMarmite website in Mauritian Creole. The page content and visual presentation were shaped around the restaurant and its local audience.
            </p>

            <p className="text-white/90 mb-4">Our approach focused on three main pillars:</p>

            <ul className="list-disc list-inside text-white/90 mb-6 space-y-2">
              <li><strong>Language & Culture:</strong> Written natively in Creole.</li>
              <li><strong>Design & Emotion:</strong> Visual identity rooted in Mauritian culture.</li>
              <li><strong>Usability:</strong> A clear experience for visitors using phones and other devices.</li>
            </ul>

            <h2 className="text-[#C89B7C] font-semibold mb-2">The Outcome</h2>
            <p className="text-white/90 mb-6">
              The completed website gave NouMarmite a dedicated online presence where visitors could learn about the restaurant in Mauritian Creole.
            </p>

            <h3 className="text-[#C89B7C] font-semibold mb-3">Project Details</h3>
            <ul className="text-white/90 list-none space-y-2 mb-6">
              <li>● Website content in Mauritian Creole</li>
              <li>● Digital presence for a local restaurant</li>
              <li>● Presentation rooted in Mauritian culture</li>
              <li>● Website design and development for a Mauritius restaurant</li>
            </ul>

            <h3 className="text-[#C89B7C] font-semibold mb-2">Reflection</h3>
            <p className="text-white/90">
              This project shows how website design and development can help a local restaurant explain its offer in the language and cultural context of its audience.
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
