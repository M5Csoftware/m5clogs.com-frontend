import Link from "next/link";
import { HomeMotion } from "../motion";

export function NotFoundView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="nf">
        <div className="wrap">
          <h1>This page didn&apos;t make it through customs</h1>
          <p>The link may be old or mistyped. Try one of these instead.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn-primary">
              Go to home
            </Link>
            <Link href="/track" className="btn btn-ghost">
              Track a shipment
            </Link>
            <Link href="/get-a-quote" className="btn btn-ghost">
              Get a quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
