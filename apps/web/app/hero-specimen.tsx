"use client";

import type { ReactNode } from "react";
import styles from "./page.module.css";

const SPECIMENS = [
  { id: "spinner", file: "spinner.tsx" },
  { id: "dollar", file: "dollar.tsx" },
  { id: "comet", file: "comet.tsx" },
  { id: "synapse", file: "synapse.tsx" },
] as const;

export function HeroSpecimen({
  previews,
}: {
  previews: Record<string, ReactNode>;
}) {
  function openLoader(id: string) {
    window.dispatchEvent(new CustomEvent("ld-select-loader", { detail: id }));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("catalog")?.scrollIntoView({
      block: "start",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <div className={styles.heroSpecimen} aria-label="Featured loaders">
      {SPECIMENS.map(({ id, file }) => (
        <button
          key={id}
          type="button"
          className={styles.specimenCell}
          onClick={() => openLoader(id)}
        >
          <span aria-hidden="true">{previews[id]}</span>
          <span className={styles.specimenLabel}>{file}</span>
        </button>
      ))}
    </div>
  );
}
