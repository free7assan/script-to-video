import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS, planPriceAmount } from "@/lib/plans";
import { SITE_LANG, SITE_REGION, SITE_URL } from "@/lib/site";
import { LandingNav } from "@/components/landing/LandingNav";
import { GetStartedCta } from "@/components/landing/GetStartedCta";
import { PlanCta } from "@/components/landing/PlanCta";
import "./landing.css";

const FEATS = [
  { label: "Channel analysis", color: "#c9b6f7" },
  { label: "Script blueprints", color: "#fcc2dc" },
  { label: "Two-phase generation", color: "#b4e6fb" },
];

const REVIEWS = [
  {
    quote:
      "GoScript read a channel I'd been stuck on for months and showed me exactly why its hooks work. The first script I wrote from that blueprint outperformed everything I'd posted.",
    name: "Creator, tech reviews",
    role: "YouTube · 48k subscribers",
    color: "#c9b6f7",
  },
  {
    quote:
      "The outline-first flow is the part I didn't know I needed. I reorder sections before writing a word, so the script never drifts halfway through.",
    name: "Creator, finance",
    role: "YouTube · 112k subscribers",
    color: "#fcc2dc",
  },
  {
    quote:
      "I stopped guessing at structure. The blueprint tells me what a 12-minute video in my niche actually looks like before I open a blank page.",
    name: "Creator, fitness",
    role: "YouTube · 26k subscribers",
    color: "#b4e6fb",
  },
  {
    quote:
      "Pulling every transcript from a channel at once is the feature that sold me. The patterns are visible in a way they never were video by video.",
    name: "Creator, cooking",
    role: "YouTube · 73k subscribers",
    color: "#ffe6a7",
  },
];

const PAGES = [
  { name: "Tech reviews", meta: "Blueprint · 12 patterns", color: "#c9b6f7", image: "/blueprint-tech-reviews.png" },
  { name: "Finance explainers", meta: "Blueprint · 9 patterns", color: "#b4e6fb", image: "/blueprint-finance.png" },
  { name: "Fitness coaching", meta: "Blueprint · 14 patterns", color: "#fcc2dc", image: "/blueprint-fitness.png" },
  { name: "Cooking shorts", meta: "Blueprint · 7 patterns", color: "#ffe6a7", image: "/blueprint-cooking.png" },
];

const SPLITS = [
  {
    title: "Give it your idea and sources",
    body: "Describe the video and add what it should be built on: a YouTube video, a web page, or a search query. GoScript pulls the transcript, the page text or the search results and hands that research to the model, so the script argues from sources instead of general knowledge.",
    color: "#e6d9fb",
    mock: "profile",
  },
  {
    title: "Approve the outline first",
    body: "You get section headings with an estimated duration for each, scaled to your target length: 3–4 sections at 5 minutes, 5–7 at 10, 7–9 at 15, 10–12 at 20. Reorder or rewrite them before a single line of script is written. Hook and call to action stay separate from the body.",
    color: "#fbe0ea",
    mock: "grid",
  },
  {
    title: "Expand into the full script",
    body: "Each approved section is expanded into spoken narration that follows your blueprint, or the standard inverted-narrative framework when you have no blueprint. Turn on visual cues and every shot is marked on its own line, ready to film.",
    color: "#d9f0fb",
    mock: "links",
  },
];

const FAQ = [
  {
    q: "What exactly does GoScript analyse?",
    a: "A YouTube channel's full video roster: transcripts, titles, publish dates and metadata. From that it extracts hook formulas, section structure, pacing and CTA patterns, and saves the result as a reusable blueprint.",
  },
  {
    q: "Do I need a blueprint to generate a script?",
    a: "No. You can generate from a plain topic description. A blueprint just makes the output follow a proven structure instead of a generic one.",
  },
  {
    q: "How does the two-phase generation work?",
    a: "Phase one produces the section outline with estimated durations. You review, reorder and rename sections. Phase two expands that approved outline into the full script, section by section.",
  },
  {
    q: "What is the difference between Free and Pro?",
    a: "Free covers channel analysis and a monthly script allowance. Pro raises the limits and unlocks the full blueprint library and unlimited scripts.",
  },
  {
    q: "Can I cancel Pro?",
    a: "Yes. Pro is billed monthly and you can cancel at any time; you keep Pro until the end of the period you already paid for, then return to Free.",
  },
];

export default function HomePage() {
  const free = PLANS.free;
  const starter = PLANS.starter;
  const pro = PLANS.pro;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "GoScript",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "Analyze YouTube channels, extract their script methodology, and write videos built on patterns that actually work.",
    inLanguage: SITE_LANG,
    areaServed: {
      "@type": "Country",
      name: SITE_REGION,
    },
    offers: [free, starter, pro].map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: (plan.amount / 100).toFixed(2),
      priceCurrency: "USD",
      category: plan.amount === 0 ? "free" : "subscription",
      eligibleRegion: {
        "@type": "Country",
        name: SITE_REGION,
      },
    })),
  };

  return (
    <div className="lk">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ── Nav ── */}
      <LandingNav />

      {/* ── Hero ── */}
      <header className="lk-hero">
        <div className="lk-hero-inner">
          <span className="lk-badge">
            <span className="lk-stars" aria-hidden>
              ★★★★★
            </span>
            Pattern-based script intelligence
          </span>

          <h1 className="lk-slab lk-h1">Write the videos that actually work</h1>

          <p className="lk-deck">
            Feed GoScript a YouTube channel. It reads every transcript and
            reverse-engineers the structure behind the videos that perform. You
            get blueprints and full scripts built on patterns, not vibes.
          </p>

          <div className="lk-claim">
            <GetStartedCta />
          </div>

          <ul className="lk-feats">
            {FEATS.map((f) => (
              <li key={f.label}>
                <span
                  className="lk-feat-dot"
                  style={{ background: f.color }}
                  aria-hidden
                />
                {f.label}
              </li>
            ))}
          </ul>

          <div className="lk-hero-shot">
            <Image
              src="/hero-script-generator.png"
              alt="GoScript script generator: a channel blueprint on the left and a generated script outline on the right"
              width={1400}
              height={913}
              priority
              sizes="(max-width: 1120px) 100vw, 1120px"
              className="lk-hero-shot-img"
            />
          </div>
        </div>
      </header>

      {/* ── Reviews ── */}
      <section id="reviews" className="lk-section lk-anchor">
        <h2 className="lk-slab lk-h2 lk-h2-center">Built for creators who ship</h2>
        <p className="lk-sub lk-sub-center">
          What changes when the structure comes from evidence instead of instinct.
        </p>

        <div className="lk-reviews">
          {REVIEWS.map((r) => (
            <article key={r.name} className="lk-review">
              <span className="lk-stars-lg" aria-hidden>
                ★★★★★
              </span>
              <p style={{ marginTop: 14 }}>{r.quote}</p>
              <div className="lk-review-foot">
                <span
                  className="lk-review-avatar"
                  style={{ background: r.color }}
                  aria-hidden
                />
                <div>
                  <div className="lk-review-name">{r.name}</div>
                  <div className="lk-review-role">{r.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Blueprints ── */}
      <section id="blueprints" className="lk-section lk-section-tight lk-anchor">
        <h2 className="lk-slab lk-h2 lk-h2-center">Blueprints you can reuse</h2>
        <p className="lk-sub lk-sub-center">
          Each analysis becomes a blueprint you reference every time you script.
        </p>

        <div className="lk-pages">
          {PAGES.map((p) => (
            <div
              key={p.name}
              className="lk-page-card"
              style={{ background: p.color }}
            >
              {p.image && (
                <Image
                  src={p.image}
                  alt={`${p.name} blueprint illustration`}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 900px) 50vw, 260px"
                  unoptimized={p.image.endsWith(".svg")}
                  className="lk-page-card-img"
                />
              )}
              <b>{p.name}</b>
              <span>{p.meta}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how" className="lk-section lk-anchor">
        <span className="lk-eyebrow">How it works</span>
        <h2 className="lk-slab lk-h2">From URL to script in three moves</h2>
        <p className="lk-sub">
          One continuous flow. Every step feeds the next, and you can stop and
          edit at any point.
        </p>

        {SPLITS.map((s, i) => (
          <div
            key={s.title}
            className={`lk-split${i % 2 === 1 ? " lk-split-rev" : ""}`}
          >
            <div className="lk-split-media" style={{ background: s.color }}>
              {i === 0 && (
                <div className="lk-mock">
                  <div className="lk-mock-label">Research sources</div>
                  <div className="lk-mock-input">
                    <span className="lk-mock-input-dot" />
                    How I edit a video in one hour
                  </div>
                  <div className="lk-mock-rows">
                    <div className="lk-mock-row">
                      <span>YouTube transcript</span>
                      <b>12:04</b>
                    </div>
                    <div className="lk-mock-row">
                      <span>Web page</span>
                      <b>read</b>
                    </div>
                    <div className="lk-mock-row">
                      <span>Search results</span>
                      <b>5</b>
                    </div>
                  </div>
                  <div className="lk-mock-foot">research context ready</div>
                </div>
              )}

              {i === 1 && (
                <div className="lk-mock">
                  <div className="lk-mock-label">Outline · 10 min target</div>
                  <div className="lk-mock-outline">
                    <div className="lk-mock-outline-item">
                      <span className="lk-mock-outline-num">01</span>
                      <span>The setup</span>
                      <span className="lk-mock-outline-time">2:10</span>
                    </div>
                    <div className="lk-mock-outline-item">
                      <span className="lk-mock-outline-num">02</span>
                      <span>Where it breaks</span>
                      <span className="lk-mock-outline-time">2:35</span>
                    </div>
                    <div className="lk-mock-outline-item">
                      <span className="lk-mock-outline-num">03</span>
                      <span>The method</span>
                      <span className="lk-mock-outline-time">3:05</span>
                    </div>
                    <div className="lk-mock-outline-item">
                      <span className="lk-mock-outline-num">04</span>
                      <span>The payoff</span>
                      <span className="lk-mock-outline-time">2:10</span>
                    </div>
                  </div>
                  <div className="lk-mock-foot">4 sections · 10:00 total</div>
                </div>
              )}

              {i === 2 && (
                <div className="lk-mock">
                  <div className="lk-mock-label">Full script · section 03</div>
                  <div className="lk-mock-script">
                    <p className="lk-mock-script-line">
                      Here is the part nobody shows you.
                    </p>
                    <p className="lk-mock-visual">[VISUAL: timeline close-up]</p>
                    <p className="lk-mock-script-line">
                      Cut the first pass before you touch the audio.
                    </p>
                    <p className="lk-mock-visual">[VISUAL: waveform scrub]</p>
                  </div>
                  <div className="lk-mock-foot">blueprint applied · visuals on</div>
                </div>
              )}

            </div>

            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="lk-section lk-anchor">
        <h2 className="lk-slab lk-h2 lk-h2-center">Simple, honest pricing</h2>
        <p className="lk-sub lk-sub-center">
          Start free. Move to Pro when you need more scripts and the full
          blueprint library.
        </p>

        <div className="lk-plans">
          <div className="lk-plan">
            <div className="lk-plan-head">
              <span className="lk-plan-name">{free.name}</span>
            </div>
            <div className="lk-plan-price">
              {planPriceAmount("free")}
              <small>/month</small>
            </div>
            <p className="lk-plan-note">Billed monthly · cancel anytime</p>
            <p className="lk-plan-desc">{free.tagline}</p>
            <ul className="lk-plan-list">
              {free.features.map((f) => (
                <li key={f}>
                  <span className="lk-check" aria-hidden>
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <PlanCta plan="free" signupHref="/signup?plan=free" />
          </div>

          <div className="lk-plan">
            <div className="lk-plan-head">
              <span className="lk-plan-name">{starter.name}</span>
            </div>
            <div className="lk-plan-price">
              {planPriceAmount("starter")}
              <small>/month</small>
            </div>
            <p className="lk-plan-note">Billed monthly · cancel anytime</p>
            <p className="lk-plan-desc">{starter.tagline}</p>
            <ul className="lk-plan-list">
              {starter.features.map((f) => (
                <li key={f}>
                  <span className="lk-check" aria-hidden>
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <PlanCta plan="starter" signupHref="/signup?plan=starter" />
          </div>

          <div className="lk-plan">
            <div className="lk-plan-head">
              <span className="lk-plan-name">{pro.name}</span>
              <span className="lk-plan-tag">Most popular</span>
            </div>
            <div className="lk-plan-price">
              {planPriceAmount("pro")}
              <small>/month</small>
            </div>
            <p className="lk-plan-note">Billed monthly · cancel anytime</p>
            <p className="lk-plan-desc">{pro.tagline}</p>
            <ul className="lk-plan-list">
              {pro.features.map((f) => (
                <li key={f}>
                  <span className="lk-check" aria-hidden>
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <PlanCta plan="pro" signupHref="/signup?plan=pro" />
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="lk-section lk-anchor">
        <h2 className="lk-slab lk-h2 lk-h2-center">Frequently asked questions</h2>

        <div className="lk-faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span className="lk-plus" aria-hidden />
              </summary>
              <div className="lk-faq-body">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="lk-section lk-section-tight">
        <div className="lk-cta">
          <h2>Analyse your first channel today</h2>
          <p>
            One link, one analysis, one blueprint. Free to start and live in
            minutes.
          </p>
          <div className="lk-claim">
            <GetStartedCta />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="lk-footer">
        <div className="lk-footer-card">
          <div className="lk-footer-top">
            <div className="lk-wordmark">GoScript</div>
            <div className="lk-footer-meta">
              <span>Reverse-engineering the structure of videos that work.</span>
              <span>
                Questions? <Link href="/login">Sign in</Link> or{" "}
                <Link href="/signup?plan=free">create an account</Link>.
              </span>
            </div>
          </div>

          <div className="lk-footer-row">
            <span>Product</span>
            <div className="lk-footer-links">
              <Link href="/channels/new">Channel analyzer</Link>
              <Link href="/video/analyze">Video analyzer</Link>
              <Link href="/blueprints">Blueprints</Link>
              <Link href="/scripts/new">Generator</Link>
            </div>
          </div>

          <div className="lk-footer-row">
            <span>Company</span>
            <div className="lk-footer-links">
              <Link href="/blog">Blog</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/login">Log in</Link>
              <Link href="/signup?plan=free">Get started</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
