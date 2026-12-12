import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "BIM Africa | Privacy Policy & Data Protection in Mauritius",
  description:
    "Read BIM Africa's Privacy Policy to learn how we collect, use, protect and manage personal data when you use our website and digital services.",
  alternates: localizedAlternates("https://bim.africa/PrivacyPolicy", "https://bim.africa/fr/politique-de-confidentialite"),
});

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
