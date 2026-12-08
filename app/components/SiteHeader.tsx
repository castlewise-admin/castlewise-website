"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Menu,
  Users,
  X,
} from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

type SiteHeaderProps = {
  /** `window` embeds the nav inside the homepage AppWindow toolbar. */
  variant?: "page" | "window";
};

export function SiteHeader({ variant = "page" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isWindow = variant === "window";

  useEffect(() => {
    if (isWindow) {
      setScrolled(false);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isWindow]);

  useEffect(() => {
    setMobileOpen(false);
    setFeaturesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFeaturesOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFeaturesOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const isFeaturesActive =
    pathname.startsWith("/for-society") || pathname.startsWith("/for-developer");

  return (
    <header
      className={`cw-header${isWindow ? " cw-header--window" : ""}${scrolled && !isWindow ? " is-scrolled" : ""}`}
    >
      <div className="wrap cw-header-inner">
        <Link href="/" className="cw-brand" aria-label="CastleWise home">
          <img
            src="/castlewise-logo-final.png"
            alt="CastleWise"
            width={152}
            height={40}
          />
        </Link>

        <div className="cw-nav-group">
          <nav className="cw-nav-links" aria-label="Primary navigation">
            <Link
              href="/"
              className={`cw-nav-link${pathname === "/" ? " is-active" : ""}`}
            >
              Home
              {pathname === "/" && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </Link>

            <div className="cw-dropdown-wrap" ref={dropdownRef}>
              <button
                type="button"
                className={`cw-nav-trigger${isFeaturesActive ? " is-active" : ""}`}
                aria-expanded={featuresOpen}
                onClick={() => setFeaturesOpen((v) => !v)}
              >
                <span>Features</span>
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  style={{
                    transform: featuresOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 160ms var(--ease-out)",
                  }}
                  aria-hidden="true"
                />
                {isFeaturesActive && (
                  <motion.span
                    layoutId="cw-nav-underline"
                    className="cw-nav-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {featuresOpen && (
                  <motion.div
                    className="cw-dropdown-menu"
                    initial={{ opacity: 0, scale: 0.96, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <Link href="/for-society" className="cw-dropdown-item">
                      <span className="cw-dropdown-item-icon" aria-hidden="true">
                        <Users size={16} />
                      </span>
                      <span>
                        <strong>For Societies</strong>
                        <span>Verified developers, e-voting & vault</span>
                      </span>
                    </Link>
                    <Link href="/for-developer" className="cw-dropdown-item">
                      <span className="cw-dropdown-item-icon" aria-hidden="true">
                        <Building2 size={16} />
                      </span>
                      <span>
                        <strong>For Developers</strong>
                        <span>Pre-qualified societies & live tenders</span>
                      </span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/events"
              className={`cw-nav-link${pathname.startsWith("/events") ? " is-active" : ""}`}
            >
              Events
              {pathname.startsWith("/events") && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </Link>
            <Link
              href="/solutions"
              className={`cw-nav-link${pathname.startsWith("/solutions") ? " is-active" : ""}`}
            >
              Solutions
              {pathname.startsWith("/solutions") && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </Link>
            <Link
              href="/about"
              className={`cw-nav-link${pathname.startsWith("/about") ? " is-active" : ""}`}
            >
              About
              {pathname.startsWith("/about") && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </Link>
            <Link
              href="/contact"
              className={`cw-nav-link${pathname.startsWith("/contact") ? " is-active" : ""}`}
            >
              Contact
              {pathname.startsWith("/contact") && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </Link>
          </nav>

          <div className="cw-header-actions">
            <Link
              href="/contact"
              className="cw-pill-btn cw-pill-btn--white cw-pill-btn--sm"
            >
              Enquiry
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
            <ShimmerButton
              href="https://platform.castlewise.in"
              external
              variant="dark"
              size="sm"
            >
              Open portal
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </ShimmerButton>
          </div>
        </div>

        <button
          type="button"
          className="cw-menu-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="cw-mobile-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={19} strokeWidth={2} /> : <Menu size={19} strokeWidth={2} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="cw-mobile-drawer"
            aria-label="Mobile navigation"
            className="cw-mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="cw-mobile-links">
              <Link href="/" className={pathname === "/" ? "is-active" : undefined}>Home</Link>
              <Link href="/for-society" className={pathname === "/for-society" ? "is-active" : undefined}>For Societies</Link>
              <Link href="/for-developer" className={pathname === "/for-developer" ? "is-active" : undefined}>For Developers</Link>
              <Link href="/events" className={pathname === "/events" ? "is-active" : undefined}>Events</Link>
              <Link href="/solutions" className={pathname === "/solutions" ? "is-active" : undefined}>Solutions</Link>
              <Link href="/plans" className={pathname === "/plans" ? "is-active" : undefined}>Plans</Link>
              <Link href="/about" className={pathname === "/about" ? "is-active" : undefined}>About</Link>
              <Link href="/contact" className={pathname === "/contact" ? "is-active" : undefined}>Contact</Link>
            </div>
            <div className="cw-mobile-actions">
              <ShimmerButton href="https://platform.castlewise.in" external variant="dark" size="md">
                Open portal
                <ArrowRight size={15} aria-hidden="true" />
              </ShimmerButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
