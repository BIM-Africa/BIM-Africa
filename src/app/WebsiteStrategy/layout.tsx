import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "Website Design & Development in Mauritius | BIM Africa",
  description:
    "Website design and development for businesses in Mauritius, including business websites, e-commerce, upgrades and ongoing maintenance.",
  alternates: localizedAlternates("https://bim.africa/WebsiteStrategy", "https://bim.africa/fr/creation-site-web"),
});

export default function WebsiteStrategyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
