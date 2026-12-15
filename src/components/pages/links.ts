import { siteConfig } from "@/lib/site-config";

const hasWhatsApp = Boolean(siteConfig.whatsappNumber);

/** Props for every "WhatsApp the desk" link. Falls back to email if no number is set. */
export const waProps = hasWhatsApp
  ? {
      href: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi M5C, I have a shipping question.")}`,
      target: "_blank",
      rel: "noopener noreferrer",
    }
  : {
      href: `mailto:${siteConfig.email}?subject=${encodeURIComponent("Shipping enquiry")}`,
    };

export const portals = {
  ecom: "https://ecom.m5clogs.com/account/login",
  courier: "https://portal.m5clogs.com/",
};
