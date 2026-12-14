import { siteConfig } from "@/lib/site-config";

export function WhatsAppButton() {
  const href = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi M5C, I have a shipping question.")}`
    : `mailto:${siteConfig.email}?subject=${encodeURIComponent("Shipping enquiry")}`;

  return (
    <a
      aria-label={
        siteConfig.whatsappNumber
          ? "Talk to the export desk on WhatsApp"
          : "Email the M5C export desk"
      }
      className="floating-contact"
      href={href}
      rel={siteConfig.whatsappNumber ? "noopener noreferrer" : undefined}
      target={siteConfig.whatsappNumber ? "_blank" : undefined}
    >
      <span aria-hidden="true">{siteConfig.whatsappNumber ? "W" : "@"}</span>
      <span className="floating-contact-label">
        {siteConfig.whatsappNumber ? "Talk to the export desk" : "Email the desk"}
      </span>
    </a>
  );
}
