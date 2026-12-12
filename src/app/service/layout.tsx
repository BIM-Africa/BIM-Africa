import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "Website, Cybersecurity & Digital Support Services | BIM Africa",
  description:
    "Explore BIM Africa's website development, cybersecurity and digital support services for businesses in Mauritius.",
  alternates: localizedAlternates("https://bim.africa/service", "https://bim.africa/fr/services"),
});

export default function ServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
