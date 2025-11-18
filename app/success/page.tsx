"use client";

import Link from "next/link";

export default function Success() {
  return (
    <main className="success-page">
      <div className="bg-grid" aria-hidden />
      <div className="success-aurora aurora-1" />
      <div className="success-aurora aurora-2" />
      <div className="success-aurora aurora-3" />
      <section className="success-card">
        <div className="success-head">
          <div className="badge">
            <span className="pulse" />
            Day pass activated
          </div>
          <h1>
            You’re in. <span>Day pass unlocked.</span>
          </h1>
          <p className="lede">
            QR is being minted and sent to your inbox. Show it at the door; coffee, fiber,
            focus pods, and rooftop views are yours for the next 24 hours.
          </p>
          <div className="success-actions">
            <button className="cta">View space map</button>
            <Link href="/" className="cta ghost">
              Back home
            </Link>
          </div>
          <div className="success-meta">
            <div className="meta">
              <p className="label">Arrive</p>
              <p className="value">Today · 7a—midnight</p>
            </div>
            <div className="meta">
              <p className="label">Duration</p>
              <p className="value">24 hours from entry</p>
            </div>
            <div className="meta">
              <p className="label">Status</p>
              <p className="value">Live · QR en route</p>
            </div>
          </div>
        </div>

        <aside className="success-pass">
          <div className="pass-header">
            <div>
              <p className="eyebrow">Neon Cove pass</p>
              <h2>Day access</h2>
            </div>
          </div>
          <div className="pass-body minimal">
            <div className="ticket-line">
              <span>Access</span>
              <strong>Full day flex pass</strong>
            </div>
            <div className="ticket-line">
              <span>Perks</span>
              <strong>Espresso bar · rooftop · monitors</strong>
            </div>
            <div className="ticket-line">
              <span>Arrival</span>
              <strong>Anytime, show QR</strong>
            </div>
          </div>
          <div className="barcode" aria-hidden>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </aside>
      </section>
    </main>
  );
}
