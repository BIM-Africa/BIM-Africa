import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "Contact BIM Africa | Digital Services in Mauritius",
  description:
    "Contact BIM Africa about website development, cybersecurity or digital support for your business in Mauritius.",
  alternates: localizedAlternates("https://bim.africa/contactus", "https://bim.africa/fr/contact"),
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
