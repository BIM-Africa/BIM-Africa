import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "Mauritius Health Travel Website Case Study | BIM Africa",
  description:
    "Explore BIM Africa's Mauritius Health Travel website project, designed to present medical travel information and support patient enquiries.",
  alternates: localizedAlternates("https://bim.africa/CaseStudy2", "https://bim.africa/fr/projets/mauritius-health-travel"),
});

export default function CaseStudy2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
