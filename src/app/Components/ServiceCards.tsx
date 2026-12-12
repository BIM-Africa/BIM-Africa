import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, ShieldCheck, Headset } from "lucide-react";

export default function ServiceCards() {
  return (
    <div>
      {/* service cards */}
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-14 mt-8 sm:mt-16 lg:mt-20 relative z-10">
        {/* Website Strategy & Development */}
        <div className="bg-[#191B19]/40 border border-[#A96B45] rounded-3xl p-4 hover:bg-[#191B19]/60 transition-all">
          <div className="flex items-center text-[#C89B7C] space-x-2">
            <Globe aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" strokeWidth={1.6} />
            <Link
              href="/WebsiteStrategy"
              aria-label="Know more about website design and development services"
              className="font-medium text-white text-sm sm:text-base hover:text-[#C89B7C] inline-flex items-center gap-1 group"
            >
              Know more
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <h3 className="text-[#C89B7C] text-xl sm:text-2xl lg:text-[26px] mt-4">
            Website Strategy & Development
          </h3>
          <p className="text-white text-xs sm:text-sm lg:text-[12px] mt-2">
          Need website design or website development in Mauritius? We plan and build business websites around your customers and goals, with options for e-commerce, upgrades and ongoing website maintenance.
          </p>
        </div>

        {/* Cybersecurity & Threat Management */}
        <div className="bg-[#191B19]/40 border border-[#A96B45] rounded-3xl p-4 hover:bg-[#191B19]/60 transition-all">
          <div className="flex items-center space-x-2 text-[#C89B7C]">
            <ShieldCheck aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" strokeWidth={1.6} />
            <Link
              href="/CyberSecurity"
              aria-label="Know more about cybersecurity and website security services"
              className="font-medium text-white text-sm sm:text-base hover:text-[#C89B7C] inline-flex items-center gap-1 group"
            >
              {"Know More"}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <h3 className="text-[#C89B7C] text-xl sm:text-2xl lg:text-[26px] mt-4">
            Cybersecurity & Threat Management
          </h3>
          <p className="text-white text-xs sm:text-sm lg:text-[12px] mt-2">
            Our cybersecurity services help businesses identify website vulnerabilities, review website security, investigate malware and plan practical recovery and ongoing protection.
          </p>
        </div>

        {/* Digital Support Outsourcing */}
        <div className="bg-[#191B19]/40 border border-[#A96B45] rounded-3xl p-4 hover:bg-[#191B19]/60 transition-all md:col-span-2 lg:col-span-1">
          <div className="flex items-center space-x-2 text-[#C89B7C]">
            <Headset aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" strokeWidth={1.6} />
            <Link
              href="/DigitalSupport"
              aria-label="Know more about digital support outsourcing services"
              className="font-medium text-white text-sm sm:text-base hover:text-[#C89B7C] inline-flex items-center gap-1 group"
            >
              {"Know More"}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <h3 className="text-[#C89B7C] text-xl sm:text-2xl lg:text-[26px] mt-4">
            Digital Support Outsourcing
          </h3>
          <p className="text-white text-xs sm:text-sm lg:text-[12px] mt-2">
            Digital support outsourcing gives your team help with IT help desk requests, customer support, data entry and technical processes, according to agreed tasks and workflows.
          </p>
        </div>
      </div>

      <div className="text-center mt-8 sm:mt-12 relative z-10 px-4">
        <p className="text-white text-sm sm:text-base">
          Build What You Need. Protect What You Have. Keep Things Running.{" "}
          <a
            href="https://wa.me/message/VLID27EWBIPND1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C89B7C] hover:text-[#C89B7C]"
          >
            Whatsapp Us
          </a>
        </p>
      </div>
    </div>
  );
}
