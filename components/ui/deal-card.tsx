"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * DealCard — scroll-triggered "card deal" entrance. The element starts
 * off-table (translated + rotated + slightly scaled down) and is dealt
 * into place with a back-out ease, mimicking a card being dropped onto
 * a felt table. Pure GSAP-driven (no static opacity:0 in CSS) so content
 * stays visible and readable even if JS fails to run.
 */
export function DealCard({
  children,
  className,
  direction = "left",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right" | "up";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fromVars =
        direction === "left"
          ? { x: -90, y: 40, rotate: -10 }
          : direction === "right"
            ? { x: 90, y: 40, rotate: 10 }
            : { x: 0, y: 110, rotate: -4 };

      const ctx = gsap.context(() => {
        gsap.from(ref.current, {
          ...fromVars,
          autoAlpha: 0,
          scale: 0.94,
          duration: 0.8,
          delay,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [direction, delay]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
