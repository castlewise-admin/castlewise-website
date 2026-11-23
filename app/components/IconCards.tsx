"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type IconCard = {
  title: string;
  copy: string;
  icon: "shield" | "vote" | "docs" | "network" | "flow" | "users" | "check";
};

const icons: Record<IconCard["icon"], React.ReactNode> = {
  shield: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l7 3v5c0 4.5-2.8 7.8-7 9-4.2-1.2-7-4.5-7-9V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  vote: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  docs: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M14 3v5h5M9 13h6M9 17h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="5" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="19" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10.2 11.2 6.5 8.2M13.8 11.2l3.7-3M10.4 13.4 7.2 16.6M13.6 13.4l3.2 3.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  ),
  flow: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h10a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M17 16l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15 19a4.5 4.5 0 0 1 5.5-4.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 12.5l2.4 2.4 4.6-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

export function IconCards({ items }: { items: IconCard[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-icon-card]"));
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(cards, { clearProps: "all" });
        return;
      }

      gsap.fromTo(
        cards,
        { y: 36, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            once: true,
          },
        },
      );

      cards.forEach((card) => {
        const mark = card.querySelector(".icon-card-mark");
        if (!mark) return;
        const enter = () => {
          gsap.to(mark, { y: -3, scale: 1.08, duration: 0.28, ease: "power2.out" });
        };
        const leave = () => {
          gsap.to(mark, { y: 0, scale: 1, duration: 0.32, ease: "power2.out" });
        };
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="icon-card-grid" ref={rootRef}>
      {items.map((item) => (
        <article key={item.title} className="icon-card" data-icon-card>
          <div className="icon-card-mark" aria-hidden="true">
            {icons[item.icon]}
          </div>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
        </article>
      ))}
    </div>
  );
}
