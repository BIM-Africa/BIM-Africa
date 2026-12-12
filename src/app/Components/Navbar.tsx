"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

/* Assets */
import LanguageToggle from "./LanguageToggle";
import BrandMark from "./BrandMark";

function BodyPortal({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  return ready ? createPortal(children, document.body) : null;
}

export default function Navbar({ locale = "en" }: { locale?: "en" | "fr" }) {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const pathname = usePathname();

  // ✅ Prevent body scroll when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = showMobileNav ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showMobileNav]);

  useEffect(() => {
    if (!showMobileNav) return;
    const previous = document.activeElement as HTMLElement | null;
    const menu = document.getElementById("mobile-navigation");
    const controls = () => menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    controls()?.[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowMobileNav(false);
      if (event.key !== "Tab") return;
      const items = controls();
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [showMobileNav]);

  // ✅ WhatsApp click handler
  const handleWhatsAppClick = () => {
    const whatsappUrl = "https://wa.me/message/VLID27EWBIPND1";
    window.open(whatsappUrl, "_blank");
  };

  // ✅ Navigation items
  const navigationItems = locale === "fr"
    ? [
        { name: "Accueil", href: "/fr" },
        { name: "À propos", href: "/fr/a-propos" },
        { name: "Services", href: "/fr/services" },
        { name: "Contact", href: "/fr/contact" },
      ]
    : [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/About" },
        { name: "Services", href: "/service" },
        { name: "Blog", href: "/blog" },
        { name: "Contact Us", href: "/contactus" },
      ];

  // ✅ Animation configs

  return (
    <div
      className="relative z-40 border-b border-white/10 bg-[#191B19]/85 text-white backdrop-blur-xl"
      
    >
      {/* ✅ Mobile Navigation */}

        {showMobileNav && (
          <BodyPortal>
            <>
            <div
              className="mobile-menu-backdrop fixed inset-0 z-[105] bg-[#191B19]/90"
              style={{ position: "fixed", inset: 0, zIndex: 10000 }}
            />

            <aside
              role="dialog"
              aria-modal="true"
              aria-label={locale === "fr" ? "Menu de navigation" : "Navigation menu"}
              id="mobile-navigation"
              className="mobile-menu-panel fixed inset-0 z-[110] overflow-y-auto"
              style={{ position: "fixed", inset: 0, zIndex: 10001, width: "100vw", height: "100dvh" }}
            >
              <div
                className="relative bg-[#191B19]"
                style={{
                  minHeight: "100dvh",
                }}
              >
                <div className="flex flex-col min-h-full pt-1 pb-6 relative">
                  {/* Top bar */}
                  <div className="flex items-center justify-between pl-4 pr-4">
                    <BrandMark />
                    <button
                      onClick={() => setShowMobileNav(false)}
                      className="text-white hover:text-[#C89B7C] p-2"
                      aria-label={locale === "fr" ? "Fermer le menu" : "Close menu"}
                    >
                      <X size={32} />
                    </button>
                  </div>

                  {/* Menu links */}
                  <nav
                    className="flex-1 flex flex-col justify-start px-8 gap-y-3 mt-6 overflow-auto"                  >
                    {navigationItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center w-full max-w-full py-3"                      >
                        <Link
                        href={item.href}
                          onClick={() => setShowMobileNav(false)}
                          className={`flex-1 text-left text-lg font-medium ${
                            pathname === item.href
                              ? "text-[#C89B7C]"
                              : "text-white hover:text-[#C89B7C]"
                          }`}
                        >
                          {item.name}
                        </Link>
                        <span
                          aria-hidden="true"
                          className={`ml-4 h-2.5 w-2.5 rounded-full ${pathname === item.href ? "bg-[#A96B45]" : "bg-white/35"}`}
                        />
                      </div>
                    ))}
                  </nav>

                  {/* Mobile CTA Button */}
                  <div
                    className="mt-6 shrink-0 px-6 pb-6"
                    style={{
                      paddingBottom:
                        "calc(env(safe-area-inset-bottom, 1rem) + 0.75rem)",
                    }}
                  >
                    <a
                      href="https://quotation.bim.africa/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <button                        className="w-full bg-[#8D5638] hover:bg-[#593B2C] text-white py-4 rounded-full text-lg font-medium"
                      >
                        {locale === "fr" ? "Devis en ligne (anglais)" : "Instant Quotation"}
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
            </>
          </BodyPortal>
        )}


      {/* ✅ Desktop Header */}
      <header className="bg-[#191B19]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between">
          <Link href={locale === "fr" ? "/fr" : "/"}>
            <BrandMark />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-6 xl:space-x-10 relative">
            {navigationItems.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className={`wave-link relative font-medium text-base ${
                  pathname === item.href ? "text-[#C89B7C]" : "text-white"
                }`}
              >
                {item.name}
                <svg
                  className="link__graphic link__graphic--slide"
                  width="300%"
                  height="100%"
                  viewBox="0 0 1200 60"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,56.5c0,0,298.666,0,399.333,0C448.336,56.5,513.994,46,597,46
                       c77.327,0,135,10.5,200.999,10.5c95.996,0,402.001,0,402.001,0"
                    fill="none"
                    stroke={pathname === item.href ? "#A96B45" : "#FFF"}
                    strokeWidth="2"
                  />
                </svg>
              </Link>
            ))}
          </nav>

          {/* CTA + Language + Mobile Menu */}
          <div className="flex items-center gap-1 sm:gap-2 xl:gap-4">
            <a
              href="https://quotation.bim.africa/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-[400px]:inline-block"
            >
              <button className="text-[#C89B7C] border border-[#A96B45] px-4 py-2 sm:px-6 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap hover:bg-[#593B2C] hover:text-white">
              {locale === "fr" ? "Devis en ligne (anglais)" : "Instant Quotation"}
              </button>
            </a>

            {/* ✅ Language toggle */}
            <LanguageToggle />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileNav((isOpen) => !isOpen)}
              className="xl:hidden text-white"
              aria-label={locale === "fr" ? "Ouvrir le menu" : "Toggle menu"}
              aria-expanded={showMobileNav}
              aria-controls="mobile-navigation"
            >
              <Menu size={28} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Wave underline style */}
        <style>{`
          a.wave-link{position:relative;padding:6px 0;background:transparent;border:0;white-space:nowrap;overflow:hidden}
          .link__graphic{position:absolute;top:0;left:0;pointer-events:none;fill:none;stroke-width:1px}
          .link__graphic--slide{top:-3px;stroke-width:2px;transition:transform .7s cubic-bezier(0,.25,.5,1)}
          a.wave-link:hover .link__graphic--slide{transform:translate3d(-66.6%,0,0)}
        `}</style>
      </header>

      {/* ✅ Floating WhatsApp Icon */}
      <BodyPortal>
        <button
          onClick={handleWhatsAppClick}
          className="fixed bottom-6 right-4 md:right-6 z-[999] bg-[#8D5638] hover:bg-[#593B2C] text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:shadow-xl pointer-events-auto"
          style={{ position: "fixed", right: "max(16px, env(safe-area-inset-right))", bottom: "max(16px, env(safe-area-inset-bottom))", zIndex: 999 }}
          title="Chat on WhatsApp"
          aria-label="Chat with BIM Africa on WhatsApp"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516" />
          </svg>
        </button>
      </BodyPortal>
    </div>
  );
}
