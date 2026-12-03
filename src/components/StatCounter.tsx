"use client";

import { useEffect, useRef, useState } from "react";

export function StatCounter({
  value,
  suffix = "",
  label,
  tone = "dark",
}: {
  value: number;
  suffix?: string;
  label: string;
  tone?: "dark" | "light";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(frame);
    }

    let frame = 0;
    let started = false;
    const duration = 1400;

    const animate = (start: number) => {
      const step = (timestamp: number) => {
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          animate(performance.now());
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div ref={ref}>
      <div
        className={
          tone === "light"
            ? "text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
            : "text-4xl font-extrabold tracking-tight text-brand-950 sm:text-5xl"
        }
      >
        {display}
        {suffix}
      </div>
      <p
        className={
          tone === "light"
            ? "mt-2 text-sm text-blue-100/70"
            : "mt-2 text-sm text-muted"
        }
      >
        {label}
      </p>
    </div>
  );
}
