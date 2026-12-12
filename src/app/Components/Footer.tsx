import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Linkedin as Linked } from "lucide-react";
import BrandMark from "./BrandMark";
import { frenchPathForEnglish } from "@/lib/localization";

export default function Footer({ locale = "en" }: { locale?: "en" | "fr" }) {
  const fr = locale === "fr";
  const link = (english: string) => fr ? frenchPathForEnglish(english) : english;
  return (
    <footer className="site-footer border-t border-white/10 bg-[#191B19] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* ---------- Mobile Footer ---------- */}
        <div className="block sm:hidden">
          <div className="grid grid-cols-2 gap-8 mb-8 text-center">
            <div>
              <h3 className="footer-heading mb-4">{fr ? "LIENS RAPIDES" : "QUICK LINKS"}</h3>
              <div className="space-y-2">
                <Link href={link("/")} className="footer-link">{fr ? "Accueil" : "Home"}</Link>
                <Link href={link("/About")} className="footer-link">{fr ? "À propos" : "About Us"}</Link>
                <Link href={link("/service")} className="footer-link">{fr ? "Services" : "Services"}</Link>
                <Link href={link("/WebsiteStrategy")} className="footer-link">{fr ? "Création de sites web" : "Website Design & Development"}</Link>
                <Link href={link("/CyberSecurity")} className="footer-link">{fr ? "Cybersécurité" : "Cybersecurity"}</Link>
                <Link href={link("/DigitalSupport")} className="footer-link">{fr ? "Assistance numérique" : "Digital Support"}</Link>
                {!fr && <Link href="/blog" className="footer-link">Blog</Link>}
              </div>
            </div>
            
          {/* Support Mobile */}
            <div>
              <h3 className="footer-heading mb-4">{fr ? "Assistance" : "Support"}</h3>
              <div className="space-y-2">
                <Link href={link("/contactus")} className="footer-link">{fr ? "Contact" : "Contact Us"}</Link>
                <Link href={link("/PrivacyPolicy")} className="footer-link">{fr ? "Confidentialité" : "Privacy Policy"}</Link>
                <Link href={link("/TermsofService")} className="footer-link">{fr ? "Conditions d’utilisation" : "Terms of Service"}</Link>
              </div>
            </div>
          </div>

          {/* Referral + Socials */}
          <div className="mb-8">
            <div className="flex flex-col min-[400px]:flex-row gap-4 items-center justify-center items-start mb-6">
              <div className="flex-1 pr-4">
                <h3 className="footer-heading mb-3">{fr ? "Programme de recommandation" : "Our Referral Program"}</h3>
                <p className="footer-copy">
                {fr ? "Vous connaissez une entreprise qui a besoin d’un site web, de cybersécurité ou d’assistance technique ? Recommandez-la à BIM Africa et recevez une récompense si le projet aboutit." : "Know a business that needs a website, security or technical support? Refer them to BIM Africa and earn rewards for every successful referral."}
                </p>
              </div>

              <div className="flex flex-col items-start space-y-4">
                <a
                  href="https://wa.me/message/VLID27EWBIPND1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fr ? "Rejoindre le programme de recommandation sur WhatsApp (Maurice)" : "Join now: referral program on WhatsApp (Mauritius)"}
                >
            <button className="footer-action bg-[#333333] border border-transparent hover:border-[#A96B45] text-white px-6 py-2 rounded-full transition-colors whitespace-nowrap">                    
              {fr ? "REJOINDRE" : "JOIN NOW"}
                  </button>
                </a>

                <div className="flex space-x-3">
                  <a aria-label={fr ? "BIM Africa sur Instagram" : "BIM Africa on Instagram"} href="https://www.instagram.com/bimafrica?igsh=dnpmYXQzNTV2eHE4" target="_blank" rel="noopener noreferrer">
                    <div className="w-10 h-10 bg-[#8D5638] rounded-full flex items-center justify-center hover:bg-[#e61c00] transition">
                      <Instagram size={20} className="text-white" />
                    </div>
                  </a>
                  <a aria-label={fr ? "BIM Africa sur Facebook" : "BIM Africa on Facebook"} href="https://www.facebook.com/share/17Kr1c4mkp/" target="_blank" rel="noopener noreferrer">
                    <div className="w-10 h-10 bg-[#8D5638] rounded-full flex items-center justify-center hover:bg-[#e61c00] transition">
                      <Facebook size={20} className="text-white" />
                    </div>
                  </a>
                  <a aria-label={fr ? "BIM Africa sur LinkedIn" : "BIM Africa on LinkedIn"} href="https://www.linkedin.com/company/bimafrica/" target="_blank" rel="noopener noreferrer">
                    <div className="w-10 h-10 bg-[#8D5638] rounded-full flex items-center justify-center">
                      <Linked size={20} className="text-white" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom (Mobile) */}
          <div className="text-center mb-8">
            <BrandMark className="mx-auto mb-4" />
              <p className="footer-meta mb-1">{fr ? "Droits d’auteur © 2026 BIM. Tous droits réservés." : "Copyright © 2026 BIM. All Rights Reserved."}</p>
            <p className="footer-meta">{fr ? "Société constituée à Maurice" : "Incorporated in Mauritius"} <br />
            {fr ? "Numéro d’entreprise :" : "Company Number:"} C190360</p>
          </div>

          <div className="footer-contact text-center border-t border-gray-800 pt-6">
            {fr ? "Appelez-nous :" : "Call Us:"} <a href="tel:+23058010730" className="hover:text-white">
              <span className="text-[#C89B7C]">+230 5801 0730</span>
            </a>
            {""}<br />
            {fr ? "Écrivez-nous :" : "Email Us:"} <a href="mailto:info@bim.africa" className="hover:text-white">
              <span className="text-[#C89B7C]">info@bim.africa</span>
            </a>
          </div>
          
        </div>

        {/* ---------- Desktop Footer ---------- */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo + Info */}
          <div className="text-left">
            <div className="text-[#C89B7C] font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight">
              <BrandMark className="brand-wordmark-large" />
            </div>
            <p className="footer-meta mt-4">{fr ? "Droits d’auteur © 2026 BIM. Tous droits réservés." : "Copyright © 2026 BIM. All Rights Reserved."}</p>
            <p className="footer-meta">{fr ? "Société constituée à Maurice" : "Incorporated in Mauritius"} <br />
            {fr ? "Numéro d’entreprise :" : "Company Number:"} C190360</p>
          </div>

          {/* Quick Links */}
          <div className="text-left">
            <h3 className="footer-heading">{fr ? "LIENS RAPIDES" : "QUICK LINKS"}</h3>
            <div className="space-y-2 sm:space-y-3 mt-4">
              <Link href={link("/")} className="footer-link">{fr ? "Accueil" : "Home"}</Link>
              <Link href={link("/About")} className="footer-link">{fr ? "À propos" : "About Us"}</Link>
              <Link href={link("/service")} className="footer-link">{fr ? "Services" : "Services"}</Link>
              <Link href={link("/WebsiteStrategy")} className="footer-link">{fr ? "Création de sites web" : "Website Design & Development"}</Link>
              <Link href={link("/CyberSecurity")} className="footer-link">{fr ? "Cybersécurité" : "Cybersecurity"}</Link>
              <Link href={link("/DigitalSupport")} className="footer-link">{fr ? "Assistance numérique" : "Digital Support"}</Link>
              {!fr && <Link href="/blog" className="footer-link">Blog</Link>}
            </div>
          </div>

          {/* Support */}
          <div className="text-left">
            <h3 className="footer-heading">{fr ? "ASSISTANCE" : "SUPPORT"}</h3>
            <div className="space-y-2 sm:space-y-3 mt-4">
              <Link href={link("/contactus")} className="footer-link">{fr ? "Contact" : "Contact Us"}</Link>
              <Link href={link("/PrivacyPolicy")} className="footer-link">{fr ? "Confidentialité" : "Privacy Policy"}</Link>
              <Link href={link("/TermsofService")} className="footer-link">{fr ? "Conditions d’utilisation" : "Terms of Service"}</Link>
            </div>
          </div>

          {/* Referral Program */}
          <div className="text-left">
            <h3 className="footer-heading">{fr ? "Programme de recommandation" : "Our Referral Program"}</h3>
            <p className="footer-copy mt-4">
            {fr ? "Vous connaissez une entreprise qui a besoin d’un site web, de cybersécurité ou d’assistance technique ? Recommandez-la à BIM Africa et recevez une récompense si le projet aboutit." : "Know a business that needs a website, security or technical support? Refer them to BIM Africa and earn rewards for every successful referral."}
            </p>
            <div className="flex flex-wrap items-start gap-3 sm:gap-4 mt-6">
              <a href="https://wa.me/message/VLID27EWBIPND1" target="_blank" rel="noopener noreferrer">
                <button className="footer-action bg-[#333333] border border-transparent hover:border-[#A96B45] text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full whitespace-nowrap">
                  {fr ? "REJOINDRE" : "JOIN NOW"}
                </button>
              </a>

              <div className="flex space-x-2 mt-2">
                <a aria-label={fr ? "BIM Africa sur Instagram" : "BIM Africa on Instagram"} href="https://www.instagram.com/bimafrica?igsh=dnpmYXQzNTV2eHE4" target="_blank" rel="noopener noreferrer">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-[#8D5638] rounded-full flex items-center justify-center hover:bg-[#e61c00] transition">
                    <Instagram size={16} className="text-white sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                  </div>
                </a>
                <a aria-label={fr ? "BIM Africa sur Facebook" : "BIM Africa on Facebook"} href="https://www.facebook.com/share/17Kr1c4mkp/" target="_blank" rel="noopener noreferrer">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-[#8D5638] rounded-full flex items-center justify-center hover:bg-[#e61c00] transition">
                    <Facebook size={16} className="text-white sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                  </div>
                </a>
                <a aria-label={fr ? "BIM Africa sur LinkedIn" : "BIM Africa on LinkedIn"} href="https://www.linkedin.com/company/bimafrica/" target="_blank" rel="noopener noreferrer">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-[#8D5638] rounded-full flex items-center justify-center hover:bg-[#e61c00] transition">
                    <Linked size={16} className="text-white sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>


        {/* ---------- Desktop Bottom ---------- */}
        <div className="footer-contact hidden sm:block border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center">
          {fr ? "Appelez-nous :" : "Call Us:"} <a href="tel:+23058010730" className="hover:text-white">
             <span className="text-[#C89B7C]">+230 5801 0730</span>
          </a>
          {"   |   "}
          {fr ? "Écrivez-nous :" : "Email Us:"} <a href="mailto:info@bim.africa" className="hover:text-white">
             <span className="text-[#C89B7C]">info@bim.africa</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
