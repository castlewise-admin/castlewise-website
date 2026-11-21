"use client";

import Image from "next/image";
import { useState } from "react";

const links = [
  { href: "#portal", label: "Portal" },
  { href: "#products", label: "Products" },
  { href: "#journey", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand-link" href="#top" aria-label="CastleWise home">
          <Image
            src="/castlewise-logo.png"
            alt="CastleWise"
            width={168}
            height={44}
            priority
          />
        </a>

        <nav className="nav-centre" aria-label="Primary">
          {links.map((link, index) => (
            <span key={link.href} className="nav-item">
              {index > 0 && <span className="nav-dot" aria-hidden="true" />}
              <a href={link.href}>{link.label}</a>
            </span>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-accent" href="#enquiry">
            Raise Enquiry
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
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
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          href="#enquiry"
          className="btn btn-accent"
          onClick={() => setOpen(false)}
        >
          Raise Enquiry
        </a>
      </nav>
    </header>
  );
}
