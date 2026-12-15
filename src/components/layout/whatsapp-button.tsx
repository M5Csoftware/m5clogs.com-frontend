import { siteConfig } from "@/lib/site-config";

export function WhatsAppButton() {
  const hasWa = Boolean(siteConfig.whatsappNumber);
  const href = hasWa
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi M5C, I have a shipping question.")}`
    : `mailto:${siteConfig.email}?subject=${encodeURIComponent("Shipping enquiry")}`;
  const label = hasWa ? "Talk to the export desk" : "Email the export desk";

  return (
    <a
      aria-label={label}
      className="floating-contact"
      href={href}
      rel={hasWa ? "noopener noreferrer" : undefined}
      target={hasWa ? "_blank" : undefined}
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
        <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.4-.3z" />
      </svg>
      <span className="tip">{label}</span>
    </a>
  );
}
