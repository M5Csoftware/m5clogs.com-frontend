import type { Route } from "next";

export const siteConfig = {
  name: "M5C Logistics",
  legalName: "M 5 Continent Logistics Solution (P) Ltd.",
  description:
    "Postal, express, air and sea freight from India, with customs handled by a 30+ year team. Trusted by 4,100+ exporters. Get an instant quote.",
  email: "info@m5clogs.com",
  phone: "+91 9560708085",
  phoneLink: "+919560708085",
  address:
    "Khasra No. 91, Bamnoli Village, Dwarka Sector 28, New Delhi 110061",
  trackingUrl: "https://portal.m5clogs.com/track?ref=",
  whatsappNumber: "919560708085",
  portals: {
    courier: "https://portal.m5clogs.com/",
    ecommerce: "https://ecom.m5clogs.com/account/login",
  },
} as const;

export const serviceLinks = [
  {
    href: "/ecommerce-export-shipping",
    label: "E-commerce delivery",
    description: "Postal and express for online sellers",
  },
  {
    href: "/express-delivery",
    label: "Express delivery",
    description: "Time-sensitive parcels and documents",
  },
  {
    href: "/air-freight",
    label: "Air freight",
    description: "Air cargo from IGI Delhi",
  },
  {
    href: "/sea-freight",
    label: "Sea freight",
    description: "FCL and LCL from Delhi NCR",
  },
  {
    href: "/warehousing-returns",
    label: "Overseas warehousing and returns",
    description: "Overseas stock, FBA prep, returns",
  },
  {
    href: "/customs-export-advisory",
    label: "Export advisory and customs",
    description: "Clear customs the first time",
  },
  {
    href: "/personal-baggage",
    label: "Personal baggage",
    description: "Belongings for study, work or a move",
  },
] as const satisfies readonly {
  href: Route;
  label: string;
  description: string;
}[];

export const featureLinks = [
  {
    href: "/know-your-customer",
    label: "Know your customer (KYC)",
    description: "Documents we need before you ship",
  },
  {
    href: "/metric-conversion",
    label: "Metric conversion",
    description: "kg, lb, cm, inches, CBM and volumetric weight",
  },
  {
    href: "/currency-calculator",
    label: "Currency calculator",
    description: "Convert invoice values to and from INR",
  },
  {
    href: "/track",
    label: "Track a shipment",
    description: "AWB, container or M5C reference",
  },
  {
    href: "/raise-a-ticket",
    label: "Raise a ticket",
    description: "Delays, damage, customs holds, billing",
  },
] as const satisfies readonly {
  href: Route;
  label: string;
  description: string;
}[];
