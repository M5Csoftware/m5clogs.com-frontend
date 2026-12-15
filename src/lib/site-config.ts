import type { Route } from "next";

export const siteConfig = {
  name: "M5C Logistics",
  legalName: "M 5 Continent Logistics Solution (P) Ltd.",
  description:
    "Postal, express, air and sea freight from India, with customs handled by a 30+ year team. Trusted by 4,100+ exporters. Get an instant quote.",
  email: "info@m5clogs.com",
  phone: "+91 11 4711 1700",
  phoneLink: "+911147111700",
  address:
    "Khasra No. 91, Bamnoli Village, Dwarka Sector 28, New Delhi 110061",
  trackingUrl: "https://portal.m5clogs.com/track?ref=",
  whatsappNumber: "",
  portals: {
    courier: "https://portal.m5clogs.com/",
    ecommerce: "https://ecom.m5clogs.com/account/login",
  },
} as const;

export const serviceLinks = [
  { href: "/ecommerce-export-shipping", label: "E-commerce delivery" },
  { href: "/express-delivery", label: "Express delivery" },
  { href: "/air-freight", label: "Air freight" },
  { href: "/sea-freight", label: "Sea freight" },
  { href: "/warehousing-returns", label: "Warehousing and returns" },
  { href: "/customs-export-advisory", label: "Export advisory" },
  { href: "/personal-baggage", label: "Personal baggage" },
] as const satisfies readonly { href: Route; label: string }[];

export const featureLinks = [
  { href: "/know-your-customer", label: "Know your customer (KYC)" },
  { href: "/metric-conversion", label: "Metric conversion" },
  { href: "/currency-calculator", label: "Currency calculator" },
  { href: "/track", label: "Track a shipment" },
  { href: "/raise-a-ticket", label: "Raise a ticket" },
] as const satisfies readonly { href: Route; label: string }[];
