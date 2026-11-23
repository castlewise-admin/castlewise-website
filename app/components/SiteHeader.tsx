"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { SpotlightNavbar } from "@/components/ui/spotlight-navbar";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const activeIndex = Math.max(
    0,
    links.findIndex((link) =>
      link.href === "/" ? pathname === "/" : pathname.startsWith(link.href),
    ),
  );

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand-link" href="/" aria-label="CastleWise home">
          <Image
            src="/castlewise-logo.png"
            alt="CastleWise"
            width={168}
            height={44}
            style={{ width: "auto", height: 34 }}
            priority
          />
        </Link>

        <div className="nav-centre">
          <SpotlightNavbar
            key={pathname}
            items={links}
            defaultActiveIndex={activeIndex}
            onItemClick={(item) => router.push(item.href)}
            className="!border-transparent !bg-transparent !shadow-none !backdrop-blur-0 !pt-0 dark:!border-transparent dark:!bg-transparent"
          />
        </div>

        <div className="header-actions">
          <a className="btn btn-accent" href="https://www.castlewise.in">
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
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
        <a
          href="https://www.castlewise.in"
          className="btn btn-accent"
          onClick={() => setOpen(false)}
        >
          Raise Enquiry
        </a>
      </nav>
    </header>
  );
}
