import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em]",
        tone === "dark" ? "text-accent-300" : "text-brand-700",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-7",
          tone === "dark" ? "bg-accent-400/70" : "bg-brand-400",
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow
          tone={tone}
          className={align === "center" ? "justify-center" : undefined}
        >
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl",
          tone === "dark" ? "text-white" : "text-brand-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-blue-100/75" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "ghost"
  | "onDark"
  | "outlineLight";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: "sm" | "md" | "lg" = "md",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    size === "sm" && "px-4 py-2 text-sm",
    size === "md" && "px-5 py-2.5 text-sm",
    size === "lg" && "px-6 py-3.5 text-base",
    variant === "primary" &&
      "bg-brand-700 text-white shadow-soft hover:bg-brand-800 hover:shadow-card",
    variant === "secondary" &&
      "bg-white text-brand-800 ring-1 ring-brand-200 hover:bg-brand-50",
    variant === "accent" &&
      "bg-accent-500 text-brand-950 hover:bg-accent-400",
    variant === "ghost" && "text-brand-700 hover:bg-brand-50",
    variant === "onDark" && "bg-white text-brand-800 hover:bg-brand-50",
    variant === "outlineLight" &&
      "border border-white/25 text-white hover:border-white/50 hover:bg-white/10",
    className,
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ariaLabel,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  const classes = buttonClasses(variant, size, className);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export function Chip({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "brand";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        tone === "light" && "bg-surface text-muted ring-1 ring-line",
        tone === "dark" && "bg-white/10 text-blue-100 ring-1 ring-white/15",
        tone === "brand" && "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
      )}
    >
      {children}
    </span>
  );
}
