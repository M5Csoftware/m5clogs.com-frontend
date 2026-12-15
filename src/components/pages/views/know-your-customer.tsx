import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";

export function KnowYourCustomerView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Features › Know your customer
          </nav>
          <h1>Know your customer (KYC)</h1>
          <p className="lead">
            Indian customs requires us to verify every shipper before an
            international shipment. Send these once, and we keep them on file
            for future shipments.
          </p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="table-scroll">
            <table className="compare" data-reveal>
              <thead>
                <tr>
                  <th scope="col">If you are</th>
                  <th scope="col">What we need</th>
                  <th scope="col">Good to know</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    An individual (gifts, samples, personal baggage)
                  </th>
                  <td>
                    One government photo ID with address, such as passport,
                    Aadhaar or voter ID, plus PAN where asked
                  </td>
                  <td>Name and address must match the shipment</td>
                </tr>
                <tr>
                  <th scope="row">A business shipping commercially</th>
                  <td>
                    IEC, GST registration, PAN, and AD code registered with
                    customs; authorisation letter for M5C
                  </td>
                  <td>
                    Needed for CSB-V, shipping bills and export incentives
                  </td>
                </tr>
                <tr>
                  <th scope="row">A business without IEC</th>
                  <td>
                    GST registration and PAN; we&apos;ll tell you whether your
                    shipment needs an IEC
                  </td>
                  <td>We can help you apply for an IEC</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: "12px" }}>
            Exact documents depend on the shipment type and destination. The
            export desk confirms your list before pickup.
          </p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap split">
          <div>
            <h2>How to send your KYC</h2>
            <ul className="ticks">
              <li>
                Send clear photos or PDFs to the export desk using an approved
                channel
              </li>
              <li>
                Or email them to info@m5clogs.com with your name and mobile
              </li>
              <li>Account clients can upload them in the client portal</li>
            </ul>
            <p className="small muted">
              We store KYC documents securely and use them only for customs and
              carrier requirements, as set out in our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </p>
          </div>
          <div className="form-card" data-reveal>
            <h3>Ready to send?</h3>
            <p>
              Message the desk with your name and shipment type. We&apos;ll
              reply with the exact list.
            </p>
            <div className="btn-row">
              {siteConfig.whatsappNumber && (
                <a {...waProps} className="btn btn-primary">
                  Send KYC on WhatsApp
                </a>
              )}
              <a
                href="mailto:info@m5clogs.com?subject=KYC%20documents"
                className={`btn ${
                  siteConfig.whatsappNumber ? "btn-ghost" : "btn-primary"
                }`}
              >
                {siteConfig.whatsappNumber
                  ? "Email instead"
                  : "Email KYC documents"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
