"use client";

import Lenis from "lenis";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) + âncoras suaves em desktop e mobile          */
/* ------------------------------------------------------------------ */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!;
      const target = id === "#" ? null : document.querySelector<HTMLElement>(id);
      if (!target) return;
      event.preventDefault();
      const header = document.querySelector<HTMLElement>(".site-header");
      lenis.scrollTo(target, { offset: -(header?.getBoundingClientRect().height ?? 0) });
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}

/* ------------------------------------------------------------------ */
/* Barra de progresso de leitura                                       */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Parallax: desloca o elemento conforme a rolagem                     */
/* ------------------------------------------------------------------ */
export function Parallax({
  children,
  className = "",
  speed = 0.2,
  rotate = 0,
  scale = 0,
}: {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  rotate?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -100}%`, `${speed * 100}%`]);
  const r = useTransform(scrollYProgress, [0, 1], [0, rotate]);
  const s = useTransform(scrollYProgress, [0, 0.5, 1], [1 - scale, 1, 1 + scale]);

  return (
    <motion.div ref={ref} className={className} style={{ y, rotate: r, scale: s }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Títulos com revelação palavra por palavra                           */
/* Sintaxe: "Linha um|*itálico* normal" -> "|" quebra linha, "~" quebra só no desktop, *...* = <em> */
/* ------------------------------------------------------------------ */
type Token = { word: string; em: boolean } | { br: true; desktopOnly?: boolean };

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  text.split("|").forEach((line, lineIndex) => {
    if (lineIndex > 0) tokens.push({ br: true });
    line.split(/(\*[^*]+\*|~)/).forEach((chunk) => {
      if (!chunk) return;
      if (chunk === "~") {
        tokens.push({ br: true, desktopOnly: true });
        return;
      }
      const em = chunk.startsWith("*") && chunk.endsWith("*");
      (em ? chunk.slice(1, -1) : chunk)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => tokens.push({ word, em }));
    });
  });
  return tokens;
}

function useInView<T extends Element>(threshold = 0.08) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function SplitHeading({
  as: Tag = "h2",
  text,
  id,
  className = "",
  delay = 0,
}: {
  as?: "h1" | "h2";
  text: string;
  id?: string;
  className?: string;
  delay?: number;
  /** Mantido por compatibilidade; o título agora anima toda vez que entra na tela */
  onLoad?: boolean;
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.08);
  const tokens = tokenize(text);
  const label = text.replace(/\*/g, "").replace(/[|~]/g, " ").replace(/\s+/g, " ");
  let wordIndex = 0;

  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={label}
      className={`split-heading ${inView ? "is-visible" : ""} ${className}`}
    >
      {tokens.map((token, index) => {
        if ("br" in token) return <br key={index} aria-hidden="true" className={token.desktopOnly ? "hero-desktop-break" : undefined} />;
        const i = wordIndex++;
        const word = (
          <span className="split-word" aria-hidden="true" key={index}>
            <span className="split-word-inner" style={{ "--i": i, "--d": `${delay}ms` } as React.CSSProperties}>
              {token.word}
            </span>
          </span>
        );
        return (
          <React.Fragment key={index}>
            {token.em ? <em>{word}</em> : word}{" "}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Parágrafo que "acende" palavra por palavra conforme a rolagem       */
/* ------------------------------------------------------------------ */
function HighlightWord({
  progress,
  range,
  children,
  em,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
  em: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const node = <motion.span style={{ opacity }}>{children}</motion.span>;
  return (
    <>
      {em ? <em>{node}</em> : node}{" "}
    </>
  );
}

export function ScrollHighlight({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 48%"] });
  const words = tokenize(text).filter((t): t is { word: string; em: boolean } => "word" in t);

  return (
    <p ref={ref} className={className}>
      {words.map((token, index) => {
        const start = index / words.length;
        return (
          <HighlightWord
            key={index}
            progress={scrollYProgress}
            range={[start, start + 1 / words.length]}
            em={token.em}
          >
            {token.word}
          </HighlightWord>
        );
      })}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Botão magnético no mouse + resposta elástica ao toque no celular    */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className="magnetic"
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Palavra rotativa (ex.: "01 / 03 — Aprender")                        */
/* ------------------------------------------------------------------ */
export function WordRotator({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="word-rotator">
      <span className="word-rotator-count">
        {String(index + 1).padStart(2, "0")} / {String(words.length).padStart(2, "0")}
      </span>
      <span className="word-rotator-window">
        {words.map((word, i) => (
          <span key={word} className={`word-rotator-word ${i === index ? "is-active" : ""} ${i === (index - 1 + words.length) % words.length ? "is-leaving" : ""}`}>
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee infinito que reage à rolagem e ao arraste de dedo no mobile */
/* ------------------------------------------------------------------ */
export function Marquee({
  items,
  className = "",
  speed = 40,
  reverse = false,
}: {
  items: React.ReactNode[];
  className?: string;
  /** segundos por volta */
  speed?: number;
  reverse?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchXRef = useRef<number | null>(null);
  const dragDeltaRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let offset = 0;
    let direction = reverse ? -1 : 1;
    let boost = 0;
    let lastY = window.scrollY;
    let last = 0;
    let raf = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (Math.abs(delta) > 0.5) {
        direction = (delta > 0 ? 1 : -1) * (reverse ? -1 : 1);
        boost = Math.min(boost + Math.abs(delta) * 0.045, 4.5);
      }
      if (Math.abs(dragDeltaRef.current) > 0.5) {
        offset += dragDeltaRef.current;
        direction = dragDeltaRef.current < 0 ? 1 : -1;
        boost = Math.min(boost + Math.abs(dragDeltaRef.current) * 0.08, 4.5);
        dragDeltaRef.current = 0;
      }
      boost *= 0.92;
      const half = track.scrollWidth / 2;
      if (half > 0) {
        offset -= direction * (half / speed) * (1 + boost) * dt;
        if (offset <= -half) offset += half;
        if (offset > 0) offset -= half;
      }
      track.style.transform = `translate3d(${offset}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, reverse]);

  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span className="marquee-item" key={i}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className}`}
      onTouchStart={(e) => {
        touchXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchMove={(e) => {
        const x = e.touches[0]?.clientX;
        if (x == null || touchXRef.current == null) return;
        dragDeltaRef.current += x - touchXRef.current;
        touchXRef.current = x;
      }}
      onTouchEnd={() => {
        touchXRef.current = null;
      }}
    >
      <div className="marquee-track" ref={trackRef}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
