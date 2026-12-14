import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage, getPage } from "@/components/pages/content-page";
import { sitePages, type SitePageSlug } from "@/lib/page-content";

type RouteParams = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(sitePages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);

  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function Page({ params }: RouteParams) {
  const { slug } = await params;
  const page = getPage(slug);

  if (!page) notFound();

  return <ContentPage page={page} slug={slug as SitePageSlug} />;
}
