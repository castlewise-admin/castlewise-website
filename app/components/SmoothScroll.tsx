"use client";

import { useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type Lenis from "lenis";

declare global {
  interface Window {
    __cwLenis?: Lenis;
  }
}

function LenisBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) window.__cwLenis = lenis;
    return () => {
      if (window.__cwLenis === lenis) window.__cwLenis = undefined;
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!enabled) return null;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        wheelMultiplier: 1,
        anchors: true,
      }}
    >
      <LenisBridge />
    </ReactLenis>
  );
}
