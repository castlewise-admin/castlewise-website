"use client";

import { useLayoutEffect, useRef } from "react";
import { HomeView } from "./HomeView";
import { initFinalHome } from "./initFinalHome";
import "./final-home.css";

export function FinalHome() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add("js", "cw-final");
    document.body.classList.add("cw-final-body");

    const cleanup = initFinalHome(root);

    return () => {
      cleanup();
      document.documentElement.classList.remove("js", "cw-final");
      document.body.classList.remove("cw-final-body");
    };
  }, []);

  return (
    <div className="cw-final-root" ref={rootRef}>
      <HomeView />
    </div>
  );
}
