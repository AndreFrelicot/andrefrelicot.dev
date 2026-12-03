"use client";

import { Brain } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { twoBrainMono, twoBrainSans } from "./fonts";
import styles from "./figure.module.css";
import { Chip, type Kind } from "./shared";

// The plate of the 2brain figures, drawn like the app's graph canvas: warm
// paper with a dot grid, type chips in mono, and the gold of the app icon for
// whatever is moving. Animations only run while the figure is on screen, and
// never with prefers-reduced-motion.

type FigureProps = {
  number: number;
  eyebrow: string;
  title: string;
  legend?: { kind: Kind; label: string }[];
  caption: ReactNode;
  children: ReactNode;
};

export function TwoBrainFigure({
  number,
  eyebrow,
  title,
  legend,
  caption,
  children,
}: FigureProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      className={`not-prose ${styles.figure} ${twoBrainSans.variable} ${twoBrainMono.variable}`}
      data-inview={inView ? "true" : "false"}
    >
      <header className={styles.head}>
        <span className={styles.mark} aria-hidden="true">
          <Brain size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.eyebrow}>
          2brain · fig. {number} — {eyebrow}
        </span>
      </header>
      <div className={styles.title}>{title}</div>
      {legend && (
        <div className={styles.legend}>
          {legend.map((item) => (
            <Chip key={item.label} kind={item.kind}>
              {item.label}
            </Chip>
          ))}
        </div>
      )}
      <div className={styles.canvas}>{children}</div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
