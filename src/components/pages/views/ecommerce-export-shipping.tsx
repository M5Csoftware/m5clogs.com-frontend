import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { waProps } from "../links";
import { siteConfig } from "@/lib/site-config";
import { SitePhoto } from "../site-photo";

export function EcommerceExportShippingView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap ph-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> › Services › Cross-border e-commerce
            </nav>
            <p style={{ margin: "0 0 12px", color: "#A6A6A6" }}>
              For Shopify, Etsy and Amazon sellers
            </p>
            <h1>
              Ship your online orders worldwide, without customs surprises
            </h1>
            <p className="lead">
              Postal and express shipping from India to destinations worldwide,
              chosen per order to protect your margin and your buyer&apos;s
              experience. CSB-V, DDP and returns handled by a desk with 30+
              years behind it.
            </p>
            <div className="btn-row" style={{ marginTop: "24px" }}>
              <Link href="/get-a-quote" className="btn btn-primary">
                Get my e-commerce rates
              </Link>
              <a {...waProps} className="btn btn-onnavy">
                {siteConfig.whatsappNumber
                  ? "Talk to the export desk on WhatsApp"
                  : "Email the export desk"}
              </a>
            </div>
            <p className="hero-note">
              Trusted by 4,100+ Indian exporters. Request a rate matched to
              your parcel&apos;s weight and destination.
            </p>
          </div>
          <div className="ph-photo">
            <SitePhoto
              name="ecommerce-seller-packing"
              alt="Indian online seller packing handmade products for international shipping"
              priority
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </div>
      </section>
      <section aria-labelledby="ec-pain">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ec-pain">
              International orders shouldn&apos;t eat your margin
            </h2>
            <p className="lead">
              Selling abroad is the easy part. Shipping is where Indian brands
              lose money, reviews and sleep.
            </p>
          </div>
          <div className="pains">
            <div data-reveal>
              <h3>Paying express for a 300 g parcel</h3>
              <p>
                Most aggregators push every order through express. For light,
                low-value items, that can cost more than the product.
              </p>
            </div>
            <div data-reveal>
              <h3>Orders stuck at customs</h3>
              <p>
                A wrong HS code, a &quot;gift&quot; label on a sale or a missing
                CSB-V filing, and your buyer waits two weeks while you answer
                angry emails.
              </p>
            </div>
            <div data-reveal>
              <h3>Returns you can&apos;t afford to bring back</h3>
              <p>
                Refused deliveries and unpaid duties abroad mean paying shipping
                twice or writing off the stock.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper" aria-labelledby="ec-sol">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ec-sol">One partner, the right route for every order</h2>
          </div>
          <div className="feature" data-reveal>
            <div className="f-art f-photo">
              <SitePhoto
                name="pricing-calculator"
                alt="Comparing postal and express shipping rates and parcel weight"
                sizes="(max-width: 860px) 100vw, 560px"
              />
            </div>
            <div>
              <h3>Postal when it saves, express when it matters</h3>
              <p>
                We compare India Post and express on every order. Light parcels
                go postal at a fraction of the cost; urgent or high-value orders
                go express with full tracking. Since January 2026, postal
                e-commerce exports can also claim RoDTEP and Duty Drawback.
              </p>
            </div>
          </div>
          <div className="feature flip" data-reveal>
            <div className="f-art f-photo">
              <SitePhoto
                name="customs-document-check"
                alt="Customs specialist reviewing export invoices and HS codes before pickup"
                sizes="(max-width: 860px) 100vw, 560px"
              />
            </div>
            <div>
              <h3>Customs checked before pickup, not after a hold</h3>
              <p>
                Our export desk reviews your invoice, HS code and declared
                value, then files CSB-V, postal electronic declarations or a
                full shipping bill, whichever your shipment needs.
              </p>
            </div>
          </div>
          <div className="feature" data-reveal>
            <div className="f-art f-photo">
              <SitePhoto
                name="delivery-abroad"
                alt="International parcel delivered smoothly to an overseas buyer's door"
                sizes="(max-width: 860px) 100vw, 560px"
              />
            </div>
            <div>
              <h3>DDP so your buyer never pays at the door</h3>
              <p>
                Pay destination duties upfront and price them into checkout.
                Fewer refusals, better reviews, more repeat orders.
              </p>
            </div>
          </div>
          <div className="feature flip" data-reveal>
            <div className="f-art f-photo">
              <SitePhoto
                name="returns-sorting"
                alt="Warehouse team sorting and consolidating international returns"
                sizes="(max-width: 860px) 100vw, 560px"
              />
            </div>
            <div>
              <h3>Returns that come home in one box</h3>
              <p>
                Overseas returns are collected and consolidated before they
                travel back, so you pay one freight bill, not dozens.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="ec-how">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ec-how">
              From your order screen to your buyer&apos;s door
            </h2>
          </div>
          <ol className="steps" data-steps>
            <li>
              <div className="ico" aria-hidden="true">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D1D1D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <path d="M4 6h16v12H4zM8 10h8M8 14h5" />
                </svg>
              </div>
              <h3>Connect or upload</h3>
              <p>
                Share orders from Shopify, Etsy or Amazon, or upload a sheet in
                our e-commerce portal.
              </p>
            </li>
            <li>
              <div className="ico" aria-hidden="true">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D1D1D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <path d="M5 20h14M12 4v10M8 10l4 4 4-4" />
                </svg>
              </div>
              <h3>We pick up and weigh</h3>
              <p>
                Pickup can be arranged across Delhi NCR for booked orders. You
                see actual vs volumetric weight.
              </p>
            </li>
            <li>
              <div className="ico" aria-hidden="true">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D1D1D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <path d="M6 3h9l4 4v14H6zM9 14l2 2 4-4" />
                </svg>
              </div>
              <h3>We clear export customs</h3>
              <p>
                The desk files CSB-V or postal declarations and resolves queries
                before dispatch.
              </p>
            </li>
            <li>
              <div className="ico" aria-hidden="true">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D1D1D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>
              <h3>Delivered and tracked</h3>
              <p>
                Your buyer gets one tracking link; you see every order&apos;s
                status in one dashboard.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="bg-navy" aria-labelledby="ec-price">
        <div className="wrap">
          <h2 id="ec-price">Know your price before you pack</h2>
          <p>
            Rates depend on your parcel&apos;s weight, dimensions and
            destination. Use the calculator to get a quote for your shipment.
          </p>
          <div className="rates">
            <div className="rate" data-reveal>
              <h3>Postal e-commerce</h3>
              <div className="price data">Request a quote</div>
              <p>Parcels up to 2 kg · transit confirmed by destination</p>
            </div>
            <div className="rate" data-reveal>
              <h3>Express economy</h3>
              <div className="price data">Request a quote</div>
              <p>
                0.5–10 kg · reliable tracking · transit confirmed by
                destination
              </p>
            </div>
            <div className="rate" data-reveal>
              <h3>Express priority</h3>
              <div className="price data">Request a quote</div>
              <p>
                Urgent and high-value orders · transit confirmed by destination
              </p>
            </div>
          </div>
          <p className="small" style={{ color: "#A6A6A6" }}>
            Rates exclude GST and destination duties. Volumetric weight applies
            (L × W × H in cm ÷ 5,000) and appears on each quote; any other
            applicable charges are listed there.
          </p>
          <div className="btn-row">
            <Link href="/get-a-quote" className="btn btn-light">
              Calculate my exact rate
            </Link>
            <Link href="/contact" className="btn btn-onnavy">
              Custom quote for 500+ parcels a month
            </Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="ec-cats">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ec-cats">Built for the categories India exports best</h2>
          </div>
          <div className="cats">
            <div data-reveal>
              <b>Jewellery and silver</b>Insured express, value declarations
              done right
            </div>
            <div data-reveal>
              <b>Apparel and textiles</b>Postal for single garments, express for
              bulk orders
            </div>
            <div data-reveal>
              <b>Ayurveda, skincare and wellness</b>Ingredient and labelling
              checks before dispatch
            </div>
            <div data-reveal>
              <b>Home decor and handicrafts</b>Packaging advice to beat
              volumetric pricing
            </div>
            <div data-reveal>
              <b>Books, art and collectibles</b>Low-cost postal with tracking
            </div>
          </div>
          <p style={{ marginTop: "24px" }}>
            Shipping food, batteries, liquids or gemstones? Rules differ by
            country. <Link href="/contact">Ask the desk before you list.</Link>
          </p>
        </div>
      </section>
      <section className="bg-paper" aria-labelledby="ec-cmp">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ec-cmp">How M5C compares</h2>
          </div>
          <div className="table-scroll">
            <table className="compare" data-reveal>
              <thead>
                <tr>
                  <th scope="col">What you need</th>
                  <th scope="col">Self-serve shipping apps</th>
                  <th scope="col">Going direct to India Post</th>
                  <th scope="col" className="us">
                    M5C
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Postal and express in one booking</th>
                  <td className="them">Express only</td>
                  <td className="them">Postal only</td>
                  <td className="us">Both, chosen per order</td>
                </tr>
                <tr>
                  <th scope="row">Customs filing checked by a person</th>
                  <td className="them">No</td>
                  <td className="them">You file yourself</td>
                  <td className="us">Yes, before pickup</td>
                </tr>
                <tr>
                  <th scope="row">DDP for buyers</th>
                  <td className="them">Some lanes</td>
                  <td className="them">No</td>
                  <td className="us">Yes, major markets</td>
                </tr>
                <tr>
                  <th scope="row">Pickup from your premises</th>
                  <td className="them">Yes</td>
                  <td className="them">Drop at post office</td>
                  <td className="us">Yes, Delhi NCR</td>
                </tr>
                <tr>
                  <th scope="row">Named contact when something breaks</th>
                  <td className="them">Ticket queue</td>
                  <td className="them">Counter staff</td>
                  <td className="us">Direct contact with the export desk</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section aria-labelledby="ec-faq">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ec-faq">E-commerce shipping questions</h2>
          </div>
          <div className="faq">
            <details open data-reveal>
              <summary>
                Can I ship Shopify orders internationally from India with M5C?
              </summary>
              <p>
                Yes. Upload or sync your orders and we pick up, file customs and
                deliver to major destinations worldwide by postal or express.
              </p>
            </details>
            <details data-reveal>
              <summary>
                Is postal shipping reliable for international e-commerce orders?
              </summary>
              <p>
                For parcels under 2 kg to major markets, postal services offer
                tracked delivery at a lower price than express, with longer
                transit. We recommend express when your buyer expects delivery
                within a week.
              </p>
            </details>
            <details data-reveal>
              <summary>
                What is the maximum value I can ship by courier under CSB-V?
              </summary>
              <p>
                Up to ₹10 lakh per consignment. Above that, we file a regular
                shipping bill.
              </p>
            </details>
            <details data-reveal>
              <summary>
                Can I offer free international shipping on my store?
              </summary>
              <p>
                Yes. Use your confirmed shipping quote to build shipping into
                your product price, and choose DDP so buyers pay nothing extra
                at delivery.
              </p>
            </details>
            <details data-reveal>
              <summary>How do you handle returns from the USA or UK?</summary>
              <p>
                We collect returns at destination, consolidate them and bring
                them back in one shipment, or hold them for resale where
                available.
              </p>
            </details>
            <details data-reveal>
              <summary>Do I need an IEC to ship e-commerce orders?</summary>
              <p>
                Yes, for commercial shipments. We help new sellers register and
                set up their AD code before the first shipment.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <h2>Find the right shipping route for your next order.</h2>
          <p>
            Share your parcel details and destination to get an e-commerce
            shipping quote with available route options.
          </p>
          <div className="btn-row" style={{ marginTop: "24px" }}>
            <Link href="/get-a-quote" className="btn btn-light">
              Get my e-commerce rates
            </Link>
            <a {...waProps} className="btn btn-onnavy">
              {siteConfig.whatsappNumber
                ? "WhatsApp the export desk"
                : "Email the export desk"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
