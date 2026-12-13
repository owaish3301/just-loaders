"use client";

import { Comet } from "@repo/ui/loaders/comet";
import { Dollar } from "@repo/ui/loaders/dollar";
import { Spinner } from "@repo/ui/loaders/spinner";
import { Synapse } from "@repo/ui/loaders/synapse";
import styles from "./page.module.css";

const SPECIMENS = [
  { id: "spinner", name: "Spinner", file: "spinner.tsx", Component: Spinner },
  { id: "dollar", name: "Dollar", file: "dollar.tsx", Component: Dollar },
  { id: "comet", name: "Comet", file: "comet.tsx", Component: Comet },
  { id: "synapse", name: "Synapse", file: "synapse.tsx", Component: Synapse },
] as const;

export function HeroSpecimen() {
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
      {SPECIMENS.map(({ id, name, file, Component }) => (
        <button
          key={id}
          type="button"
          className={styles.specimenCell}
          onClick={() => openLoader(id)}
        >
          <span aria-hidden="true">
            <Component size={40} label={name} />
          </span>
          <span className={styles.specimenLabel}>{file}</span>
        </button>
      ))}
    </div>
  );
}
