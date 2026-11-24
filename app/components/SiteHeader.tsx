"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#journey", label: "Journey" },
  { href: "/#ecosystem", label: "Ecosystem" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      setOverHero(false);
      return;
    }

    const hero = document.querySelector(".land-hero");
    if (!hero) {
      setOverHero(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setOverHero(entry.isIntersecting && entry.boundingClientRect.top < 120);
      },
      { threshold: [0, 0.15, 0.4, 0.7, 1] },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className={`site-header${overHero ? " site-header--over-hero" : ""}`}>
      <div className="wrap header-bar">
        <Link className="logo" href="/" aria-label="CastleWise home">
          <Image
            src="/castlewise-logo.png"
            alt="CastleWise"
            width={260}
            height={76}
            priority
            style={{ height: 68, width: "auto" }}
          />
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : link.href.startsWith("/#")
                  ? false
                  : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "is-active" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="header-link" href="https://www.castlewise.in">
            Raise Enquiry
          </a>
          <a className="btn b1 sm header-cta" href="https://platform.castlewise.in">
            Open the portal
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 5h12M3 9h12M3 13h12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={`m-${link.href}`}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href="https://www.castlewise.in" className="btn b2 sm">
            Raise Enquiry
          </a>
          <a href="https://platform.castlewise.in" className="btn b1 sm">
            Open the portal
          </a>
        </nav>
      ) : null}
    </header>
  );
}
