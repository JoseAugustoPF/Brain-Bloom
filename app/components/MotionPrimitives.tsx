"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reveals content with a smooth fade, lift, and de-blur when entering the viewport.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-6 opacity-0 blur-[2px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface BorderBeamProps {
  children: React.ReactNode;
  className?: string;
  radius?: number;
}

/**
 * Traveling golden border beam inspired by 21st.dev Border Beam Panel.
 * Uses a masked conic-gradient ring so inner card content never repaints.
 */
export function BorderBeamCard({
  children,
  className = "",
  radius = 24,
}: BorderBeamProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const cls = `he-beam-${uid}`;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef(35);
  const speedRef = useRef(34);
  const targetSpeedRef = useRef(34);

  const paint = useCallback((angle: number) => {
    cardRef.current?.style.setProperty(
      "--he-beam-angle",
      `${(((angle % 360) + 360) % 360).toFixed(2)}deg`,
    );
  }, []);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      paint(35);
      return;
    }

    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (!last) last = now;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      speedRef.current += (targetSpeedRef.current - speedRef.current) * Math.min(1, dt * 6);
      angleRef.current += speedRef.current * dt;
      paint(angleRef.current);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paint]);

  const css = useMemo(
    () => `
.${cls} .he-beam-ring,
.${cls} .he-beam-glow {
  position: absolute;
  inset: -1px;
  border-radius: ${radius}px;
  pointer-events: none;
  background: conic-gradient(
    from var(--he-beam-angle, 35deg),
    transparent 0deg,
    rgba(201, 162, 75, 0.08) 18deg,
    rgba(201, 162, 75, 0.48) 46deg,
    rgba(235, 204, 128, 0.85) 56deg,
    rgba(255, 241, 194, 0.92) 60deg,
    transparent 65deg,
    transparent 360deg
  );
}
.${cls} .he-beam-ring {
  padding: 1.5px;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
.${cls} .he-beam-glow {
  filter: blur(10px);
  opacity: 0.24;
  z-index: 0;
}
`,
    [cls, radius],
  );

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => {
        targetSpeedRef.current = 110;
      }}
      onMouseLeave={() => {
        targetSpeedRef.current = 34;
      }}
      className={`relative ${cls} ${className}`}
    >
      <style>{css}</style>
      <div className="he-beam-glow" aria-hidden="true" />
      <div className="he-beam-ring" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
