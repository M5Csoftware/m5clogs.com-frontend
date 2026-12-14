import Link from "next/link";
import { featureLinks, serviceLinks, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand brand-footer" href="/">
              <span aria-hidden="true" className="brand-mark">
                M5C
              </span>
              <span className="brand-copy">
                <strong>M5C Logistics</strong>
                <small>Every route. Every rule. Handled.</small>
              </span>
            </Link>
            <p className="footer-summary">
              Export shipping and logistics from India, from a single parcel to
              a full container.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Tools &amp; company</h2>
            <ul>
              {featureLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/about">About M5C</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Visit us</h2>
            <address>{siteConfig.address}</address>
            <p>
              <a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phone}</a>
              <br />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <br />
              Mon–Sat, [9:30 am–7:00 pm IST]
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 {siteConfig.legalName}
          </span>
          <div>
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refund-policy">Cancellation and refund policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
