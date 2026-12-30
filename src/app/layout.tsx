import type { Metadata } from "next";
import { Suspense } from "react";
import { Lato } from "next/font/google";
import "@fontsource/sansation/400.css";
import "@fontsource/sansation/700.css";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { SiteMotion } from "@/components/layout/site-motion";
import { ToastProvider } from "@/components/layout/toast-provider";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://m5clogs.com"),
  title: {
    default: "M5C Logistics – Export Shipping & Freight from India",
    template: "%s | M5C Logistics",
  },
  description: siteConfig.description,
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "M5C Logistics – Export smarter, not just faster",
    description:
      "Postal, express, air and sea freight under one roof, with a customs-first export desk in New Delhi.",
    type: "website",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <ScrollToTop />
        <WhatsAppButton />
        <Suspense fallback={null}>
          <SiteMotion />
        </Suspense>
        <ToastProvider />
      </body>
    </html>
  );
}
