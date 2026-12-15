"use client";

import Link from "next/link";
import { useState } from "react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="announcement" role="region" aria-label="Announcement">
      <p>
        New for 2026: postal e-commerce exports now qualify for RoDTEP and Duty
        Drawback.{" "}
        <Link href="/customs-export-advisory">See if your shipments qualify</Link>
      </p>
      <button
        aria-label="Dismiss announcement"
        className="announcement-close"
        onClick={() => setVisible(false)}
        type="button"
      >
        ×
      </button>
    </div>
  );
}
