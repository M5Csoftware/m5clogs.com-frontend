import Link from "next/link";
import "../site-pages.css";
import { HomeMotion } from "../motion";
import { MetricCalculator } from "@/components/forms/calculators";

export function MetricConversionView() {
  return (
    <main id="main" className="m5c-page">
      <HomeMotion />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › Features › Metric conversion
          </nav>
          <h1>Metric conversion</h1>
          <p className="lead">
            Quick conversions for weights, sizes and volumes, plus the
            volumetric weight carriers bill you for.
          </p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap">
          <MetricCalculator />
        </div>
      </section>
    </main>
  );
}
