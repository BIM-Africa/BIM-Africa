import type { Metadata } from "next";
import FrenchSitePage from "./FrenchSitePage";
import { getFrenchMetadata } from "@/lib/frenchMetadata";

export const metadata: Metadata = getFrenchMetadata("home");

export default function FrenchHomePage() {
  return <FrenchSitePage route="home"/>;
}
