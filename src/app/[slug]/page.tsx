import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContentPage, getPage } from "@/components/pages/content-page";
import { AboutView } from "@/components/pages/views/about";
import { AirFreightView } from "@/components/pages/views/air-freight";
import { ContactView } from "@/components/pages/views/contact";
import { CustomsExportAdvisoryView } from "@/components/pages/views/customs-export-advisory";
import { CurrencyCalculatorView } from "@/components/pages/views/currency-calculator";
import { EcommerceExportShippingView } from "@/components/pages/views/ecommerce-export-shipping";
import { ExpressDeliveryView } from "@/components/pages/views/express-delivery";
import { GetAQuoteView } from "@/components/pages/views/get-a-quote";
import { KnowYourCustomerView } from "@/components/pages/views/know-your-customer";
import { MetricConversionView } from "@/components/pages/views/metric-conversion";
import { PersonalBaggageView } from "@/components/pages/views/personal-baggage";
import { RaiseATicketView } from "@/components/pages/views/raise-a-ticket";
import { SeaFreightView } from "@/components/pages/views/sea-freight";
import { TrackView } from "@/components/pages/views/track";
import { WarehousingReturnsView } from "@/components/pages/views/warehousing-returns";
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

function PageFallback() {
  return (
    <main id="main" aria-busy="true" aria-label="Loading page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Loading</p>
          <h1>Loading page</h1>
          <p className="page-lead">Please wait while this page loads.</p>
        </div>
      </section>
      <section className="content-section">
        <div className="container narrow-container">
          <p>Loading content...</p>
        </div>
      </section>
    </main>
  );
}

async function ResolvedPage({ params }: RouteParams) {
  const { slug } = await params;
  const page = getPage(slug);

  if (!page) notFound();
  if (slug === "ecommerce-export-shipping") {
    return <EcommerceExportShippingView />;
  }
  if (slug === "about") return <AboutView />;
  if (slug === "contact") return <ContactView />;
  if (slug === "currency-calculator") return <CurrencyCalculatorView />;
  if (slug === "express-delivery") return <ExpressDeliveryView />;
  if (slug === "air-freight") return <AirFreightView />;
  if (slug === "customs-export-advisory") return <CustomsExportAdvisoryView />;
  if (slug === "sea-freight") return <SeaFreightView />;
  if (slug === "personal-baggage") return <PersonalBaggageView />;
  if (slug === "warehousing-returns") return <WarehousingReturnsView />;
  if (slug === "track") return <TrackView />;
  if (slug === "get-a-quote") return <GetAQuoteView />;
  if (slug === "know-your-customer") return <KnowYourCustomerView />;
  if (slug === "metric-conversion") return <MetricConversionView />;
  if (slug === "raise-a-ticket") return <RaiseATicketView />;

  return <ContentPage page={page} slug={slug as SitePageSlug} />;
}

export default function Page({ params }: RouteParams) {
  return (
    <Suspense fallback={<PageFallback />}>
      <ResolvedPage params={params} />
    </Suspense>
  );
}
