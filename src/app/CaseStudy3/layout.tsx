import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "Mauritius Travel & Tour Website Case Study | BIM Africa",
  description:
    "Explore BIM Africa's Mauritius Travel & Tour website project, built with Next.js to present tours and help visitors make enquiries.",
  alternates: localizedAlternates("https://bim.africa/CaseStudy3", "https://bim.africa/fr/projets/mauritius-travel-tour"),
});

export default function CaseStudy3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
