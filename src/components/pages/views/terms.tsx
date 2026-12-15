import Link from "next/link";
import { HomeMotion } from "../motion";

export function TermsView() {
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
            › Terms and Conditions
          </nav>
          <h1>Terms and Conditions of Service</h1>
          <p className="muted">Last updated: 5 December 2026</p>
          <p>
            These terms apply when you (&quot;Shipper&quot;) book any service
            with M 5 Continent Logistics Solution (P) Ltd. (&quot;M5C&quot;),
            through this website, our portals, WhatsApp, phone or email. By
            handing over a shipment or confirming a booking, you accept these
            terms. Where M5C uses a carrier (India Post, an express network, an
            airline or a shipping line), that carrier&apos;s own conditions of
            carriage also apply to its part of the journey.
          </p>
          <div className="toc">
            <b>Contents</b>
            <ol>
              <li>
                <a href="#tc-1">Services</a>
              </li>
              <li>
                <a href="#tc-2">Shipper responsibilities</a>
              </li>
              <li>
                <a href="#tc-3">Prohibited and restricted goods</a>
              </li>
              <li>
                <a href="#tc-4">Customs, duties and taxes</a>
              </li>
              <li>
                <a href="#tc-5">Rates and weight</a>
              </li>
              <li>
                <a href="#tc-6">Payment</a>
              </li>
              <li>
                <a href="#tc-7">Transit times</a>
              </li>
              <li>
                <a href="#tc-8">Liability</a>
              </li>
              <li>
                <a href="#tc-9">Insurance</a>
              </li>
              <li>
                <a href="#tc-10">Claims</a>
              </li>
              <li>
                <a href="#tc-11">Undeliverable shipments</a>
              </li>
              <li>
                <a href="#tc-12">Force majeure</a>
              </li>
              <li>
                <a href="#tc-13">Governing law</a>
              </li>
            </ol>
          </div>
          <h2 id="tc-1">1. Services</h2>
          <p>
            M5C arranges pickup, consolidation, export customs clearance,
            international carriage by postal, express, air or sea, destination
            delivery, warehousing and returns, as agreed in your booking or
            quote. Quotes are valid for [7] days unless stated otherwise.
          </p>
          <h2 id="tc-2">2. Shipper responsibilities</h2>
          <ul>
            <li>
              Describe the contents, quantity and value of each shipment
              completely and truthfully.
            </li>
            <li>
              Provide accurate invoices, packing lists, HS codes (or the
              information we need to classify them), and valid IEC, GSTIN and AD
              code where required.
            </li>
            <li>
              Pack goods to withstand normal handling in international transit.
              M5C may repack at the Shipper&apos;s cost where packing is unsafe.
            </li>
            <li>
              Ensure that shipping the goods is lawful in India, in transit
              countries and at destination.
            </li>
          </ul>
          <p>
            The Shipper is responsible for fines, penalties, storage, return or
            destruction costs caused by incorrect or incomplete information.
          </p>
          <h2 id="tc-3">3. Prohibited and restricted goods</h2>
          <p>
            M5C will not carry goods prohibited under Indian law, the
            destination country&apos;s law or the carrier&apos;s rules,
            including narcotics, weapons and ammunition, explosives, counterfeit
            goods, currency and negotiable instruments, live animals, human
            remains, and hazardous materials not declared and packed under IATA
            or IMDG rules. Restricted goods such as lithium batteries, perfumes,
            liquids, food, Ayurvedic products, cosmetics, precious metals and
            gemstones are accepted only with prior written approval and the
            required documents. M5C may refuse, hold or return any shipment it
            reasonably believes breaks these rules.
          </p>
          <h2 id="tc-4">4. Customs, duties and taxes</h2>
          <ul>
            <li>
              M5C files export declarations (including shipping bills, CSB and
              postal electronic declarations) on the information the Shipper
              provides. The Shipper remains the exporter of record.
            </li>
            <li>
              Under DDU/DAP terms, destination duties and taxes are payable by
              the consignee. If the consignee refuses to pay, the Shipper is
              liable for those charges and for return costs.
            </li>
            <li>
              Under DDP terms, the Shipper pays estimated duties and taxes in
              advance. Any difference assessed by destination customs will be
              billed or refunded.
            </li>
            <li>
              Export incentives (RoDTEP, Duty Drawback, RoSCTL, IGST refund) are
              subject to eligibility and government rules. M5C files claims
              correctly but does not guarantee approval or the amount of any
              benefit.
            </li>
          </ul>
          <h2 id="tc-5">5. Rates and weight</h2>
          <p>
            Charges are based on the greater of actual weight and volumetric
            weight (L × W × H in cm ÷ 5,000 for express and postal parcels, or
            as stated by the air or sea carrier). Weights and dimensions
            measured at the M5C hub or by the carrier prevail over those
            declared. Fuel, security and remote-area surcharges, and GST, apply
            as stated in your quote.
          </p>
          <h2 id="tc-6">6. Payment</h2>
          <p>
            Payment is due before dispatch unless you have an approved credit
            account. Credit accounts are payable within [15] days of invoice.
            M5C may hold shipments, including later ones, until overdue amounts
            are paid, and may charge interest on overdue amounts at [18]% per
            year.
          </p>
          <h2 id="tc-7">7. Transit times</h2>
          <p>
            Transit times are estimates, not guarantees, unless a guaranteed
            service is expressly booked in writing. Customs inspections, carrier
            capacity, weather and destination conditions may cause delays. M5C
            is not liable for loss arising from delay except under a guaranteed
            service.
          </p>
          <h2 id="tc-8">8. Liability</h2>
          <p>
            Unless additional cover is bought under section 9, M5C&apos;s
            liability for loss of or damage to a shipment is limited to the
            lower of (a) the declared value, (b) the actual cost of the goods,
            and (c) [₹X per kg / ₹Y per shipment], or the limit applying to the
            carrier used under international conventions (Universal Postal
            Convention, Montreal Convention, or the applicable sea carriage
            rules), whichever is lower. M5C is not liable for indirect or
            consequential loss, including loss of profit, market or sales.
            Nothing in these terms limits liability that cannot be limited by
            law.
          </p>
          <h2 id="tc-9">9. Insurance</h2>
          <p>
            Shippers can buy cargo insurance through M5C for the declared value
            at the time of booking, at [X]% of declared value (minimum [₹Y]).
            Insurance claims are governed by the insurer&apos;s policy terms.
          </p>
          <h2 id="tc-10">10. Claims</h2>
          <p>
            Report visible damage or shortage within [7] days of delivery, and
            non-delivery within [30] days of the expected delivery date, by
            emailing <a href="mailto:claims@m5clogs.com">claims@m5clogs.com</a>{" "}
            [confirm address] with the reference, photographs and invoice.
            Charges must be paid in full before a claim is processed; claims
            cannot be deducted from charges.
          </p>
          <h2 id="tc-11">11. Undeliverable and refused shipments</h2>
          <p>
            If a shipment cannot be delivered or is refused, M5C will contact
            the Shipper for instructions. Return, re-delivery, storage, duty and
            disposal costs are payable by the Shipper. Shipments unclaimed after
            [60] days may be disposed of as permitted by law and the
            carrier&apos;s rules.
          </p>
          <h2 id="tc-12">12. Force majeure</h2>
          <p>
            M5C is not liable for failure or delay caused by events outside its
            reasonable control, including natural disasters, war, conflict
            affecting shipping routes, strikes, government action, customs
            holds, cyber incidents and carrier capacity shutdowns.
          </p>
          <h2 id="tc-13">13. Governing law and disputes</h2>
          <p>
            These terms are governed by the laws of India. Disputes will first
            be raised with our support team and then the management. Unresolved
            disputes are subject to the exclusive jurisdiction of the courts at
            New Delhi. Consumers retain their rights under the Consumer
            Protection Act, 2019.
          </p>
          <p>
            Contact: <a href="mailto:info@m5clogs.com">info@m5clogs.com</a> ·
            +91 11 4711 1700
          </p>
        </div>
      </section>
    </main>
  );
}
