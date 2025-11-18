"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type AccessType = "entry" | "desk";

export default function Home() {
  const [name, setName] = useState("");
  const [accessType, setAccessType] = useState<AccessType>("entry");
  const router = useRouter();

  const price = useMemo(() => (accessType === "desk" ? 2 : 1), [accessType]);
  const passName = useMemo(() => name.trim(), [name]);
  const canSubmit = passName.length > 0;

  return (
    <main className="page">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-grid" aria-hidden />
      <section className="card">
        <div className="hero-pane">
          <div className="pill">
            <span className="dot" />
            Day pass — instant access
          </div>
          <h1>
            Neon Cove <span>cowork</span>
          </h1>
          <p className="lede">
            Ultra-fast fiber, crafted coffee, and views that make deadlines feel
            optional. Work here for a day and forget what ordinary offices feel
            like.
          </p>
          <div className="hero-grid">
            <div className="hero-card">
              <div className="label">Atmosphere</div>
              <div className="value">sunrise to midnight</div>
              <p>Natural light mornings, neon nights, plants everywhere.</p>
            </div>
            <div className="hero-card">
              <div className="label">Speed</div>
              <div className="value">2.5 gbps</div>
              <p>Glass fiber internet, private booths, and podcast nooks.</p>
            </div>
            <div className="hero-card">
              <div className="label">Perks</div>
              <div className="value">free pours</div>
              <p>Barista shots, bubbly taps, snack wall, and rooftop sunsets.</p>
            </div>
          </div>
          <div className="hero-footer">
            <div className="avatars">
              <div className="avatar">UX</div>
              <div className="avatar">AI</div>
              <div className="avatar">DEV</div>
            </div>
            <div className="footnote">
              Open seats right now — float in, plug in, or claim a desk.
            </div>
          </div>
        </div>
        <div className="form-pane">
          <div className="form-card">
            <div className="form-header">
              <div>
                <p className="eyebrow">Access code: minted in 30 seconds</p>
                <h2>Grab your day</h2>
              </div>
              <div className="price-chip">
                <span>${price}</span>
                <small>/day</small>
              </div>
            </div>
            <form className="form">
              <label className="field">
                <span>Name for the pass</span>
                <input
                  type="text"
                  placeholder="Ava, Noor, Mateo..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <div className="field">
                <span>Pick your vibe</span>
                <div className="access-grid">
                  <button
                    type="button"
                    className={`access ${accessType === "entry" ? "active" : ""}`}
                    onClick={() => setAccessType("entry")}
                  >
                    <div className="access-head">
                      <span className="pill ghost">$1</span>
                      Lounge entry
                    </div>
                    <p>Roam freely, chill couches, espresso on tap.</p>
                  </button>
                  <button
                    type="button"
                    className={`access ${accessType === "desk" ? "active" : ""}`}
                    onClick={() => setAccessType("desk")}
                  >
                    <div className="access-head">
                      <span className="pill ghost">$2</span>
                      Dedicated desk
                    </div>
                    <p>
                      Your own desk, monitor vault, focus lighting, concierge print.
                    </p>
                  </button>
                </div>
              </div>
              <div className="summary">
                <div>
                  <p className="eyebrow">Total</p>
                  <div className="total">${price}.00</div>
                </div>
                <div className="ticket">
                  <span>Pass name</span>
                  <strong>{passName || "Future you"}</strong>
                </div>
              </div>
              <button
                className="cta"
                type="button"
                disabled={!canSubmit}
                onClick={() => {
                  if (!canSubmit) return;
                  router.push("/success");
                }}
              >
                Unlock the day
              </button>
              <p className="terms">
                $1 for lounge entry · $2 for a desk · Daylight hours + night neon
                afterglow. Cancel anytime before arrival. Instant QR sent to your
                inbox.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
