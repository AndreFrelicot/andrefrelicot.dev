import type { ReactNode } from "react";
import styles from "./figure.module.css";

// Helpers shared by the server-rendered figures and the client plate.

export type TwoBrainLocale = "fr" | "en" | "es" | "pt";

/** Copy lives next to each figure, keyed by locale. French is the fallback. */
export function pickCopy<T>(copy: Record<TwoBrainLocale, T>, locale: TwoBrainLocale | undefined): T {
  return copy[locale ?? "fr"] ?? copy.fr;
}

/** The node types of the 2brain graph, reused as the figures' colour code. */
export type Kind = "source" | "wiki" | "entity" | "project" | "task" | "note";

export function Chip({ kind, children }: { kind: Kind; children: ReactNode }) {
  return (
    <span className={styles.chip} data-kind={kind}>
      {children}
    </span>
  );
}
