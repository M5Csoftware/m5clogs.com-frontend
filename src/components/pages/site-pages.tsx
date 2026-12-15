import type { Metadata } from "next";
import { EcommerceExportShippingView } from "./views/ecommerce-export-shipping";
import { AirFreightView } from "./views/air-freight";
import { SeaFreightView } from "./views/sea-freight";
import { CustomsExportAdvisoryView } from "./views/customs-export-advisory";
import { WarehousingReturnsView } from "./views/warehousing-returns";
import { AboutView } from "./views/about";
import { TrackView } from "./views/track";
import { GetAQuoteView } from "./views/get-a-quote";
import { ContactView } from "./views/contact";
import { ExpressDeliveryView } from "./views/express-delivery";
import { PersonalBaggageView } from "./views/personal-baggage";
import { KnowYourCustomerView } from "./views/know-your-customer";
import { MetricConversionView } from "./views/metric-conversion";
import { CurrencyCalculatorView } from "./views/currency-calculator";
import { RaiseATicketView } from "./views/raise-a-ticket";
import { PrivacyPolicyView } from "./views/privacy-policy";
import { TermsView } from "./views/terms";
import { RefundPolicyView } from "./views/refund-policy";
import { NotFoundView } from "./views/404";

/** slug -> page component (404 is used by app/not-found.tsx) */
export const sitePageViews: Record<string, () => React.JSX.Element> = {
  "ecommerce-export-shipping": EcommerceExportShippingView,
  "air-freight": AirFreightView,
  "sea-freight": SeaFreightView,
  "customs-export-advisory": CustomsExportAdvisoryView,
  "warehousing-returns": WarehousingReturnsView,
  about: AboutView,
  track: TrackView,
  "get-a-quote": GetAQuoteView,
  contact: ContactView,
  "express-delivery": ExpressDeliveryView,
  "personal-baggage": PersonalBaggageView,
  "know-your-customer": KnowYourCustomerView,
  "metric-conversion": MetricConversionView,
  "currency-calculator": CurrencyCalculatorView,
  "raise-a-ticket": RaiseATicketView,
  "privacy-policy": PrivacyPolicyView,
  terms: TermsView,
  "refund-policy": RefundPolicyView,
  "404": NotFoundView,
};

export const sitePageMeta: Record<string, Metadata> = {
  "ecommerce-export-shipping": {
    title: { absolute: "Cross-Border E-Commerce Shipping from India – M5C" },
    description:
      "Ship Shopify, Etsy and Amazon orders from India by postal or express. DDP options, CSB-V filing and one tracking link.",
  },
  "air-freight": {
    title: {
      absolute: "Air Freight Forwarder in Delhi – Air Cargo Export | M5C",
    },
    description:
      "Air cargo from IGI Delhi to global hubs, with export customs, documentation and pickup handled by M5C's freight desk. Request rates today.",
  },
  "sea-freight": {
    title: { absolute: "Sea Freight FCL & LCL from India – M5C Logistics" },
    description:
      "Full-container and shared-container sea freight from Delhi NCR via ICD and west-coast ports. Transparent quotes and customs support.",
  },
  "customs-export-advisory": {
    title: { absolute: "Export Customs Clearance & Advisory, Delhi – M5C" },
    description:
      "Avoid customs holds and missed incentives. M5C's export desk checks HS codes, invoices and CSB or postal filings before your shipment moves.",
  },
  "warehousing-returns": {
    title: {
      absolute: "Overseas Warehousing & Returns for Indian Sellers – M5C",
    },
    description:
      "Overseas storage, FBA prep and returns consolidation for Indian exporters, so you sell faster abroad and stop losing money on RTOs.",
  },
  about: {
    title: {
      absolute:
        "About M5C Logistics – Leadership, 30 Years in Express & Freight",
    },
    description:
      "M5C Logistics was founded in 2023 on three decades of express and freight experience. 300+ professionals, 6 international markets, hubs in Delhi, Ahmedabad, Mumbai and Ludhiana.",
  },
  track: {
    title: { absolute: "Track Your Shipment – AWB & Container – M5C" },
    description:
      "Enter your AWB, container or M5C reference number to see live status across postal, express and freight legs.",
  },
  "get-a-quote": {
    title: { absolute: "Get an Export Shipping Quote – M5C Logistics" },
    description:
      "Tell us weight, destination and product. Get a price range in minutes and a confirmed quote from our export desk the same working day.",
  },
  contact: {
    title: {
      absolute: "Contact M5C Logistics – Export Desk, Dwarka, New Delhi",
    },
    description:
      "Call, WhatsApp or visit the M5C export desk at Dwarka Sector 28, New Delhi. Get answers on shipping, customs and freight.",
  },
  "express-delivery": {
    title: {
      absolute: "Express Delivery from India – International Courier | M5C",
    },
    description:
      "Time-sensitive parcels and documents from India through major express networks, door to door, with customs handled by M5C.",
  },
  "personal-baggage": {
    title: {
      absolute: "Send Personal Baggage Abroad from India – M5C Logistics",
    },
    description:
      "Send your belongings abroad for study, work or relocation. M5C packs, clears customs and delivers your personal baggage from Delhi.",
  },
  "know-your-customer": {
    title: {
      absolute: "Know Your Customer (KYC) for Shipping – M5C Logistics",
    },
    description:
      "Documents M5C needs before your international shipment: KYC for individuals and businesses shipping from India.",
  },
  "metric-conversion": {
    title: {
      absolute: "Metric Conversion for Shipping – kg, lb, cm, inch, CBM | M5C",
    },
    description:
      "Convert kg to lb, cm to inches, CBM to cubic feet, and work out volumetric weight for your international shipment.",
  },
  "currency-calculator": {
    title: { absolute: "Currency Calculator – Convert to and from INR | M5C" },
    description:
      "Convert invoice and shipment values between Indian rupees and USD, GBP, EUR, AED, AUD, CAD and more.",
  },
  "raise-a-ticket": {
    title: { absolute: "Raise a Support Ticket – M5C Logistics" },
    description:
      "Report a delay, damage, customs hold, billing or pickup issue. Get a ticket number and a reply from the M5C export desk.",
  },
  "privacy-policy": {
    title: { absolute: "Privacy Policy – M5C Logistics" },
    description:
      "How M5C Logistics collects, uses and protects personal data under the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.",
  },
  terms: {
    title: { absolute: "Terms and Conditions of Carriage – M5C Logistics" },
    description:
      "Terms and conditions for shipping, customs and freight services provided by M5C Logistics.",
  },
  "refund-policy": {
    title: { absolute: "Cancellation and Refund Policy – M5C Logistics" },
    description:
      "When you can cancel an M5C shipment and how refunds are processed.",
  },
  "404": {
    title: { absolute: "Page not found – M5C Logistics" },
    description: "This page could not be found.",
  },
};
