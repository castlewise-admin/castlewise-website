import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export function SiteFooter() {
  return (
    <>
      {/* Curiosity-Driven Portal Registration Banner on EVERY page */}
      <section className="cw-navy-cta-section">
        <div className="wrap">
          <div className="cw-navy-cta-banner">
            <div className="max-w-xl">
              <span className="cw-navy-cta-kicker">
                <Sparkles size={13} aria-hidden="true" />
                See what&apos;s waiting inside the Castlewise Portal
              </span>
              <h2>Ready to put your society or developer profile on the portal?</h2>
              <p className="cw-navy-cta-sub">
                Unlock live redevelopment tenders, verified CDR scorecards,
                Encrypted, secured member e-Voting, and GR-2026 document vaults in minutes.
              </p>
              <ul className="cw-navy-cta-checks">
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>GR-2026 compliant workflow</span>
                </li>
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Verified developers only</span>
                </li>
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Encrypted, secured member e-Voting</span>
                </li>
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Every document on record</span>
                </li>
              </ul>
            </div>

            <div className="cw-navy-cta-actions">
              <ShimmerButton
              
                href="https://platform.castlewise.in/login"
                external
                variant="light"
                size="lg"
              >
                Register your society
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </ShimmerButton>
              <a
                href="https://platform.castlewise.in/developer/register"
                target="_blank"
                rel="noopener noreferrer"
                className="cw-pill-btn cw-pill-btn--glass cw-pill-btn--lg"
              >
                Register as a developer
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Light Architectural Footer with Subtle Giant Watermark */}
      <footer className="cw-footer">
        <div className="wrap">
          <div className="cw-footer-grid">
            <div className="cw-footer-brand">
              <Link href="/" aria-label="Castlewise home">
                <img
                  src="/castlewise-logo-final.png"
                  alt="Castlewise"
                  width={136}
                  height={36}
                />
              </Link>
              <p className="cw-footer-desc">
                GR-compliant redevelopment for 2026. Castlewise facilitates
                tendering and acts as PMC only when members appoint it. It is
                not the developer.
              </p>
            </div>

            <div className="cw-footer-col">
              <h4>Explore</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/for-society">For Societies</Link></li>
                <li><Link href="/for-developer">For Developers</Link></li>
                <li><Link href="/events">Events</Link></li>
                <li><Link href="/solutions">Solutions</Link></li>
                <li><Link href="/plans">Plans</Link></li>
                <li><Link href="/gallery">Gallery</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="cw-footer-col">
              <h4>Reach us</h4>
              <ul>
                <li><a href="tel:+919923125299">+91 99231 25299</a></li>
                <li>
                  <a
                    href="https://platform.castlewise.in/login"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    platform.castlewise.in
                  </a>
                </li>
              </ul>
              <p className="cw-footer-address" style={{ marginTop: "0.75rem" }}>
                302, Shree Vidyanand Terraces Society, Dr Ketkar Rd, off Prabhat
                Road, near Kalmadi High School, Erandwane, Pune, Maharashtra
                411004
              </p>
            </div>
          </div>

          <div className="cw-footer-bottom">
            <span>© 2026 Castlewise. All rights reserved.</span>
            <span className="cw-portal-online">
              <span className="cw-portal-online-dot" aria-hidden="true" />
              Portal online
            </span>
          </div>
        </div>

        <div className="cw-footer-watermark" aria-hidden="true">
          Castlewise
        </div>
      </footer>
    </>
  );
}
