import PageSchema from "../Components/PageSchema";
import { withSocialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { localizedAlternates } from "@/lib/localization";

export const metadata: Metadata = withSocialMetadata({
  title: "BIM Africa | Terms of Service & Website Use in Mauritius",
  description:
    "Read BIM Africa's Terms of Service covering website development, cybersecurity, digital support, payments, service use and your responsibilities as a client.",
  alternates: localizedAlternates("https://bim.africa/TermsofService", "https://bim.africa/fr/conditions-d-utilisation"),
});

export default function TermsOfServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <><PageSchema metadata={metadata} />{children}</>;
}
