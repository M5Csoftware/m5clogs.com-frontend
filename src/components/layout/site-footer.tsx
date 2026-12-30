import Image from "next/image";
import Link from "next/link";
import { featureLinks, serviceLinks, siteConfig } from "@/lib/site-config";

// Paste real profile URLs. Icons with an empty URL are hidden.
const social = { linkedin: "", instagram: "", youtube: "" };

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand brand-footer" href="/">
              <Image alt="" height={48} src="/logo.svg" style={{ height: 48, width: "auto" }} width={45} />
              <span className="brand-copy">
                <strong>M5C Logistics</strong>
                <small>Every route. Every rule. Handled.</small>
              </span>
            </Link>
            <p className="footer-summary">
              Export shipping and logistics from India, from a single parcel to a full container.
            </p>
            <div className="social">
              {social.linkedin && (
                <a aria-label="M5C on LinkedIn" href={social.linkedin} rel="noopener noreferrer" target="_blank">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#D9D9D9" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" /></svg>
                </a>
              )}
              {social.instagram && (
                <a aria-label="M5C on Instagram" href={social.instagram} rel="noopener noreferrer" target="_blank">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D9D9D9" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#D9D9D9" /></svg>
                </a>
              )}
              {social.youtube && (
                <a aria-label="M5C on YouTube" href={social.youtube} rel="noopener noreferrer" target="_blank">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#D9D9D9" aria-hidden="true"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.8 15.1V8.9l5.6 3.1z" /></svg>
                </a>
              )}
            </div>
          </div>

          <div>
            <h2>Services</h2>
            <ul>
              {serviceLinks.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/get-a-quote">Get a quote</Link></li>
              <li><a href="https://portal.m5clogs.com/" rel="noopener noreferrer" target="_blank">Courier login</a></li>
              <li><a href="https://ecom.m5clogs.com/account/login" rel="noopener noreferrer" target="_blank">E-commerce login</a></li>
            </ul>
            <h2 style={{ marginTop: 22 }}>Features</h2>
            <ul>
              {featureLinks.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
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
              Mon–Sat, [9:30 am–7:00 pm]
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {siteConfig.legalName}</span>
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
