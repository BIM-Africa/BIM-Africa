"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { englishPathForFrench, frenchPathForEnglish } from "@/lib/localization";

export default function LanguageToggle() {
  const pathname = usePathname();
  const french = pathname === "/fr" || pathname.startsWith("/fr/");
  const href = french ? englishPathForFrench(pathname) : frenchPathForEnglish(pathname);

  return (
    <Link
      href={href}
      aria-label={french ? "Passer en anglais" : "Passer en français"}
      translate="no"
      className="notranslate bg-white rounded-full p-1 sm:p-2 flex items-center space-x-1"
    >
      <div aria-hidden="true" className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#8D5638] flex items-center justify-center">
        <span className="text-white text-xs font-bold">+</span>
      </div>
      <span className="text-black text-xs sm:text-sm font-medium px-1 sm:px-2">
        {french ? "ENG" : "FR"}
      </span>
    </Link>
  );
}
