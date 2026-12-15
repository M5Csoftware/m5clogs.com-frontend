import Link from "next/link";
import { HomeMotion } from "../motion";
import { waProps } from "../links";

export function RefundPolicyView() {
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
            › Cancellation and Refund Policy
          </nav>
          <h1>Cancellation and Refund Policy</h1>
          <p className="muted">Last updated: 5 December 2026</p>
          <table>
            <tbody>
              <tr>
                <th>When you cancel</th>
                <th>What you pay</th>
                <th>Refund</th>
              </tr>
              <tr>
                <td>Before pickup</td>
                <td>Nothing</td>
                <td>Full refund of any prepayment</td>
              </tr>
              <tr>
                <td>After pickup, before export filing</td>
                <td>Pickup and handling charge [₹X]</td>
                <td>Balance refunded</td>
              </tr>
              <tr>
                <td>After export customs filing</td>
                <td>
                  Filing, handling and any carrier charges already incurred
                </td>
                <td>Balance refunded, if any</td>
              </tr>
              <tr>
                <td>After dispatch to the carrier</td>
                <td>
                  Full freight charge; return costs if you ask for the shipment
                  back
                </td>
                <td>No refund of freight</td>
              </tr>
            </tbody>
          </table>
          <h2>Refunds for service failures</h2>
          <p>
            If M5C fails to dispatch a shipment within the agreed time through
            its own fault, you may cancel and receive a full refund of charges
            for that shipment. Duties and taxes paid under DDP that destination
            customs refunds will be passed back to you once received.
          </p>
          <h2>How refunds are paid</h2>
          <p>
            Refunds are made to the original payment method or the bank account
            on file within [7–10] working days of approval. Wallet or account
            credits can be used for future shipments.
          </p>
          <h2>How to cancel</h2>
          <p>
            Email <a href="mailto:info@m5clogs.com">info@m5clogs.com</a> or{" "}
            <a {...waProps}>WhatsApp the desk</a> with your M5C reference.
            Cancellation is effective when we confirm it.
          </p>
        </div>
      </section>
    </main>
  );
}
