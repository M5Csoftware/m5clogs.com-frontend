export default function Loading() {
  return (
    <div className="m5c-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="m5c-loader-card">
        <div className="m5c-loader-brand">
          <span className="m5c-loader-mark">M5C</span>
          <span className="m5c-loader-title">M5C Logistics</span>
        </div>

        <div className="m5c-loader-route" aria-hidden="true">
          <span className="m5c-loader-dot" />
          <span className="m5c-loader-track">
            <span className="m5c-loader-pulse" />
            <svg
              className="m5c-loader-plane"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" />
            </svg>
          </span>
          <span className="m5c-loader-dot dest" />
        </div>

        <p className="m5c-loader-text">
          Preparing your route<span className="m5c-loader-dots" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
