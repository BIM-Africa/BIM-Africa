import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "NouMarmite Website Case Study | BIM Africa",
  description:
    "Explore BIM Africa's NouMarmite project: a Mauritian Creole-language website shaped around local food, culture and mobile visitors.",
  alternates: localizedAlternates("https://bim.africa/CaseStudy1", "https://bim.africa/fr/projets/noumarmite"),
});

export default function CaseStudy1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
