"use client";

import * as React from "react";
import Link from "next/link";

type Variant = "dark" | "navy" | "light";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

type ShimmerButtonProps =
  | (BaseProps & {
      href: string;
      external?: boolean;
      onClick?: never;
      type?: never;
      disabled?: never;
    })
  | (BaseProps & {
      href?: never;
      external?: never;
      onClick?: React.MouseEventHandler<HTMLButtonElement>;
      type?: "button" | "submit" | "reset";
      disabled?: boolean;
    });

/**
 * Magic UI-inspired ShimmerButton:
 * Rotating luminous border beam + specular top inner highlight + 0.96 press scale.
 */
export function ShimmerButton({
  children,
  variant = "dark",
  size = "md",
  className = "",
  ...rest
}: ShimmerButtonProps) {
  const classes = `magic-shimmer-btn magic-shimmer-btn--${variant} magic-shimmer-btn--${size} ${className}`.trim();

  const inner = (
    <>
      <span className="magic-shimmer-spark" aria-hidden="true" />
      <span className="magic-shimmer-backdrop" aria-hidden="true" />
      <span className="magic-shimmer-highlight" aria-hidden="true" />
      <span className="magic-shimmer-content">{children}</span>
    </>
  );

  if ("href" in rest && rest.href) {
    if (rest.external || rest.href.startsWith("http")) {
      return (
        <a
          href={rest.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={rest.href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={classes}
    >
      {inner}
    </button>
  );
}
