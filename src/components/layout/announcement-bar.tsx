"use client";

import { useState } from "react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="announcement" role="region" aria-label="Announcement">
      <p>
        Export shipping from India, with postal, express and freight options
        under one roof.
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
