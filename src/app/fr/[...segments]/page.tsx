import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FrenchSitePage from "../FrenchSitePage";
import { getFrenchMetadata, frenchMetadataRoutes } from "@/lib/frenchMetadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return frenchMetadataRoutes.map((route) => ({ segments: route.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }): Promise<Metadata> {
  const { segments } = await params;
  return getFrenchMetadata(segments.join("/"));
}

export default async function FrenchPublicPage({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const route = segments.join("/");
  if (!frenchMetadataRoutes.includes(route)) notFound();
  return <FrenchSitePage route={route}/>;
}
