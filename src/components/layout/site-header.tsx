import Link from "next/link";
import { featureLinks, serviceLinks } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <nav aria-label="Main navigation" className="site-nav">
          <Link aria-label="M5C Logistics home" className="brand" href="/">
            <span aria-hidden="true" className="brand-mark">
              M5C
            </span>
            <span className="brand-copy">
              <strong>M5C Logistics</strong>
              <small>Every route. Every rule. Handled.</small>
            </span>
          </Link>

          <details className="nav-menu">
            <summary>Menu</summary>
            <div className="nav-panel">
              <details className="nav-dropdown">
                <summary>Services</summary>
                <div className="dropdown-panel">
                  {serviceLinks.map((item) => (
                    <Link href={item.href} key={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>
              <details className="nav-dropdown">
                <summary>Tools &amp; support</summary>
                <div className="dropdown-panel">
                  {featureLinks.map((item) => (
                    <Link href={item.href} key={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <div className="nav-actions">
                <Link className="text-link" href="/track">
                  Track
                </Link>
                <Link className="button button-primary" href="/get-a-quote">
                  Get a quote
                </Link>
              </div>
            </div>
          </details>

          <div className="desktop-nav">
            <details className="nav-dropdown">
              <summary>Services</summary>
              <div className="dropdown-panel">
                {serviceLinks.map((item) => (
                  <Link href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
            <details className="nav-dropdown">
              <summary>Tools &amp; support</summary>
              <div className="dropdown-panel">
                {featureLinks.map((item) => (
                  <Link href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="desktop-actions">
            <Link className="text-link" href="/track">
              Track
            </Link>
            <Link className="button button-primary" href="/get-a-quote">
              Get a quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
