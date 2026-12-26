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
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { springTab } from "@/components/motion/tokens";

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
  const closeTimer = useRef<number | null>(null);
  const isWindow = variant === "window";

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openFeatures = () => {
    clearCloseTimer();
    setFeaturesOpen(true);
  };

  const scheduleCloseFeatures = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => {
      setFeaturesOpen(false);
    }, 140);
  };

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
      clearCloseTimer();
    };
  }, []);

  const isFeaturesActive =
    pathname.startsWith("/for-society") || pathname.startsWith("/for-developer");
  const isEventsActive = pathname.startsWith("/events");

  return (
    <header
      className={`cw-header${isWindow ? " cw-header--window" : ""}${scrolled && !isWindow ? " is-scrolled" : ""}`}
    >
      <div className="wrap cw-header-inner">
        <Link href="/" className="cw-brand" aria-label="Castlewise home">
          <img
            src="/castlewise-logo-final.png"
            alt="Castlewise"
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
                  transition={springTab}
                />
              )}
            </Link>

            <div
              className="cw-dropdown-wrap"
              ref={dropdownRef}
              onMouseEnter={openFeatures}
              onMouseLeave={scheduleCloseFeatures}
            >
              <button
                type="button"
                className={`cw-nav-trigger${isFeaturesActive ? " is-active" : ""}`}
                aria-expanded={featuresOpen}
                aria-haspopup="menu"
                onClick={() => setFeaturesOpen((v) => !v)}
                onFocus={openFeatures}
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
                    transition={springTab}
                  />
                )}
              </button>

              <AnimatePresence>
                {featuresOpen && (
                  <motion.div
                    className="cw-dropdown-menu"
                    role="menu"
                    initial={{ opacity: 0, scale: 0.96, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                    onMouseEnter={openFeatures}
                    onMouseLeave={scheduleCloseFeatures}
                  >
                    <Link href="/for-society" className="cw-dropdown-item" role="menuitem">
                      <span className="cw-dropdown-item-icon" aria-hidden="true">
                        <Users size={16} strokeWidth={1.9} />
                      </span>
                      <span>
                        <strong>For Societies</strong>
                        <span>Verified developers, e-voting & vault</span>
                      </span>
                    </Link>
                    <Link href="/for-developer" className="cw-dropdown-item" role="menuitem">
                      <span className="cw-dropdown-item-icon" aria-hidden="true">
                        <Building2 size={16} strokeWidth={1.9} />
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
              className={`cw-nav-link cw-nav-link--events${isEventsActive ? " is-active" : ""}`}
            >
              <Sparkles size={13} strokeWidth={2.2} aria-hidden="true" />
              Events
              {isEventsActive && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={springTab}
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
                  transition={springTab}
                />
              )}
            </Link>
            <Link
              href="/gallery"
              className={`cw-nav-link${pathname.startsWith("/gallery") ? " is-active" : ""}`}
            >
              Gallery
              {pathname.startsWith("/gallery") && (
                <motion.span
                  layoutId="cw-nav-underline"
                  className="cw-nav-underline"
                  transition={springTab}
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
                  transition={springTab}
                />
              )}
            </Link>
          </nav>

          <div className="cw-header-actions">
            <Link
              href="https://platform.castlewise.in/pricing"
              className="cw-pill-btn cw-pill-btn--white cw-pill-btn--sm"
            >
              Register
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
            <ShimmerButton
              href="https://platform.castlewise.in/login"
              external
              variant="dark"
              size="sm"
            >
              Login
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </ShimmerButton>
          </div>
        </div>

        <div className="cw-mobile-login-wrap">
          <ShimmerButton href="https://platform.castlewise.in/login" external variant="dark" size="sm" className="cw-mobile-login">
            Login
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </ShimmerButton>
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
              <Link href="/events" className={`cw-mobile-events${pathname.startsWith("/events") ? " is-active" : ""}`}>
                Events
              </Link>
              <Link href="/solutions" className={pathname === "/solutions" ? "is-active" : undefined}>Solutions</Link>
              <Link href="https://platform.castlewise.in/pricing" className={pathname === "/pricing" ? "is-active" : undefined}>Plans</Link>
              <Link href="/gallery" className={pathname === "/gallery" ? "is-active" : undefined}>Gallery</Link>
              <Link href="/contact" className={pathname === "/contact" ? "is-active" : undefined}>Contact</Link>
            </div>
            {/* <div className="cw-mobile-actions">
              <ShimmerButton href="https://platform.castlewise.in" external variant="dark" size="md">
                Open portal
                <ArrowRight size={15} aria-hidden="true" />
              </ShimmerButton>
            </div> */}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
