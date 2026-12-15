import Link from "next/link";
import { HomeMotion } from "../motion";

export function PrivacyPolicyView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="tight">
        <div className="wrap legal">
          <nav
            className="crumbs"
            aria-label="Breadcrumb"
            style={{ color: "var(--steel5)" }}
          >
            <Link href="/" style={{ color: "var(--blue)" }}>
              Home
            </Link>{" "}
            › Privacy Policy
          </nav>
          <h1>Privacy Policy</h1>
          <p className="muted">Last updated: 5 December 2026</p>
          <p>
            This policy explains how M 5 Continent Logistics Solution (P) Ltd.
            (&quot;M5C&quot;, &quot;we&quot;, &quot;us&quot;) handles your
            personal data when you use m5clogs.com, our client portals, WhatsApp
            and phone channels, or our shipping services. We act as a Data
            Fiduciary under the Digital Personal Data Protection Act, 2023
            (&quot;DPDP Act&quot;) and the Digital Personal Data Protection
            Rules, 2025.
          </p>
          <div className="toc">
            <b>Contents</b>
            <ol>
              <li>
                <a href="#pp-1">At a glance</a>
              </li>
              <li>
                <a href="#pp-2">Data we collect</a>
              </li>
              <li>
                <a href="#pp-3">Why we use it</a>
              </li>
              <li>
                <a href="#pp-4">Consent and withdrawal</a>
              </li>
              <li>
                <a href="#pp-5">Who we share it with</a>
              </li>
              <li>
                <a href="#pp-6">Transfers outside India</a>
              </li>
              <li>
                <a href="#pp-7">How long we keep it</a>
              </li>
              <li>
                <a href="#pp-8">Security and breaches</a>
              </li>
              <li>
                <a href="#pp-9">Your rights</a>
              </li>
              <li>
                <a href="#pp-10">Children&apos;s data</a>
              </li>
              <li>
                <a href="#pp-11">Cookies</a>
              </li>
              <li>
                <a href="#pp-12">Grievance Officer</a>
              </li>
            </ol>
          </div>
          <h2 id="pp-1">1. At a glance</h2>
          <table>
            <tbody>
              <tr>
                <th>What</th>
                <th>Summary</th>
              </tr>
              <tr>
                <td>Data we collect</td>
                <td>
                  Contact details, shipment and consignee details, KYC
                  documents, payment records, website usage data
                </td>
              </tr>
              <tr>
                <td>Main purposes</td>
                <td>
                  Quoting, booking, customs filing, delivery, billing, support,
                  legal compliance
                </td>
              </tr>
              <tr>
                <td>Shared with</td>
                <td>
                  Carriers (India Post, express and freight partners), customs
                  authorities, payment and IT service providers
                </td>
              </tr>
              <tr>
                <td>Your rights</td>
                <td>
                  Access, correction, completion, erasure, withdrawal of
                  consent, grievance redressal, nomination
                </td>
              </tr>
              <tr>
                <td>Contact</td>
                <td>
                  Grievance Officer,{" "}
                  <a href="mailto:grievance@m5clogs.com">
                    grievance@m5clogs.com
                  </a>{" "}
                  [confirm address]
                </td>
              </tr>
            </tbody>
          </table>
          <h2 id="pp-2">2. Data we collect</h2>
          <ul>
            <li>
              <b>Contact data:</b> name, mobile number, email, business name,
              address.
            </li>
            <li>
              <b>Shipment data:</b> sender and consignee names, addresses and
              phone numbers, contents, declared value, weight, dimensions,
              invoices and packing lists.
            </li>
            <li>
              <b>KYC and compliance data:</b> IEC, GSTIN, AD code, PAN, and
              identity and address proof required by customs and the carriers
              for each shipment type.
            </li>
            <li>
              <b>Payment data:</b> invoices, payment references and bank
              transfer details. Card details are processed by our payment
              gateway and are not stored by us.
            </li>
            <li>
              <b>Usage data:</b> IP address, device and browser type, pages
              visited and form interactions on our website.
            </li>
          </ul>
          <p>
            When you give us a consignee&apos;s details, you confirm you are
            entitled to share them with us for delivery of that shipment.
          </p>
          <h2 id="pp-3">3. Why we use it</h2>
          <table>
            <tbody>
              <tr>
                <th>Purpose</th>
                <th>Basis</th>
              </tr>
              <tr>
                <td>Prepare quotes and respond to enquiries</td>
                <td>Your consent</td>
              </tr>
              <tr>
                <td>
                  Book, clear, transport and deliver shipments; tracking updates
                </td>
                <td>Your consent and the service you requested</td>
              </tr>
              <tr>
                <td>File shipping bills, CSB and postal declarations; KYC</td>
                <td>Legal obligation under customs and tax law</td>
              </tr>
              <tr>
                <td>Billing, accounting and recovering dues</td>
                <td>Legal obligation and legitimate use</td>
              </tr>
              <tr>
                <td>Service messages on WhatsApp, SMS and email</td>
                <td>Your consent</td>
              </tr>
              <tr>
                <td>Marketing about our services</td>
                <td>
                  Separate, optional consent that you can withdraw at any time
                </td>
              </tr>
              <tr>
                <td>Fraud prevention, security and legal claims</td>
                <td>Legitimate uses permitted under the DPDP Act</td>
              </tr>
            </tbody>
          </table>
          <h2 id="pp-4">4. Consent and withdrawal</h2>
          <p>
            Where we rely on consent, we ask for it with a clear notice at the
            point of collection, such as the checkbox on our forms. You can
            withdraw consent at any time by emailing the Grievance Officer or
            replying STOP to our messages. Withdrawal is as easy as giving
            consent. It does not affect processing already done, and we may
            still need to keep some data to complete a shipment in progress or
            meet legal requirements.
          </p>
          <h2 id="pp-5">5. Who we share it with</h2>
          <ul>
            <li>
              India Post, express couriers, airlines, shipping lines and their
              agents, to carry and deliver your shipment.
            </li>
            <li>
              Indian Customs (including via ICEGATE), DGFT and destination
              customs authorities, to clear your shipment.
            </li>
            <li>
              Data Processors acting for us: cloud hosting, CRM, payment
              gateways and messaging providers, under contracts requiring them
              to protect your data.
            </li>
            <li>
              Government or law-enforcement agencies where required by law.
            </li>
          </ul>
          <p>We do not sell personal data.</p>
          <h2 id="pp-6">6. Transfers outside India</h2>
          <p>
            International shipping requires sending sender and consignee details
            to carriers and customs authorities in the destination country. We
            transfer data abroad only as needed for your shipment and in line
            with any restrictions notified by the Central Government under the
            DPDP Act.
          </p>
          <h2 id="pp-7">7. How long we keep it</h2>
          <p>
            We keep shipment, customs and billing records for the periods
            required by customs, GST and income-tax law, typically [8] years
            from the end of the relevant financial year. Enquiry data that does
            not lead to a shipment is deleted within [12] months of our last
            contact, unless you ask us to delete it earlier. Website logs are
            kept for at least one year for security purposes, as required by the
            DPDP Rules.
          </p>
          <h2 id="pp-8">8. Security and breaches</h2>
          <p>
            We use reasonable security safeguards, including encryption in
            transit, access controls, logging and staff confidentiality
            obligations. If a personal data breach affects you, we will inform
            you and the Data Protection Board of India as required by the DPDP
            Act and Rules, describing what happened, the likely impact and the
            steps you can take.
          </p>
          <h2 id="pp-9">9. Your rights</h2>
          <ul>
            <li>
              <b>Access:</b> a summary of the personal data we process about you
              and the processing activities.
            </li>
            <li>
              <b>Correction, completion and updating</b> of inaccurate or
              incomplete data.
            </li>
            <li>
              <b>Erasure</b> of data no longer needed for the purpose or a legal
              requirement.
            </li>
            <li>
              <b>Grievance redressal:</b> a response from us within [the period
              prescribed under the DPDP Rules].
            </li>
            <li>
              <b>Nomination:</b> appoint someone to exercise your rights in case
              of death or incapacity.
            </li>
          </ul>
          <p>
            To exercise a right, email the Grievance Officer from your
            registered email or mobile. We may verify your identity before
            acting. If you are not satisfied with our response, you may complain
            to the Data Protection Board of India.
          </p>
          <h2 id="pp-10">10. Children&apos;s data</h2>
          <p>
            Our services are meant for businesses and adults. We do not
            knowingly collect personal data of children under 18 without
            verifiable consent of a parent or lawful guardian.
          </p>
          <h2 id="pp-11">11. Cookies</h2>
          <p>
            We use essential cookies to run the website and, with your consent,
            analytics cookies to understand how visitors use it. You can block
            cookies in your browser settings; essential features may stop
            working.
          </p>
          <h2 id="pp-12">12. Grievance Officer</h2>
          <p>
            [Name], Grievance Officer
            <br />M 5 Continent Logistics Solution (P) Ltd.
            <br />
            Khasra No. 91, Bamnoli Village, Dwarka Sector 28, New Delhi 110061
            <br />
            Email:{" "}
            <a href="mailto:grievance@m5clogs.com">grievance@m5clogs.com</a> ·
            Phone: +91 11 4711 1700
          </p>
          <p>
            We may update this policy. The &quot;Last updated&quot; date shows
            the latest version; material changes will be notified on this page
            and, where required, by email or message.
          </p>
        </div>
      </section>
    </main>
  );
}
