"use client";

import { useMemo, useState, type ComponentType } from "react";
import { catalog } from "./catalog";
import type { LoaderProps } from "@repo/ui/shared/types";
import { CopyButton } from "./copy-button";
import styles from "./page.module.css";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function DetailGraphic({
  component: Graphic,
  label,
}: {
  component: ComponentType<LoaderProps>;
  label: string;
}) {
  return <Graphic size={88} label={label} />;
}

export function LoaderBrowser({ sources }: { sources: Record<string, string> }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(catalog[0]?.id ?? "");

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return catalog
      .filter((item) => {
        if (!needle) return true;
        return (
          item.name.toLowerCase().includes(needle) ||
          item.fileName.toLowerCase().includes(needle) ||
          item.use.toLowerCase().includes(needle)
        );
      })
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query]);

  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const present = new Set(items.map((item) => item.name[0]?.toUpperCase()));

  function jumpTo(letter: string) {
    const match = items.find((item) => item.name[0]?.toUpperCase() === letter);
    if (!match) return;
    setSelectedId(match.id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`loader-${match.id}`)?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <div className={styles.browser}>
      <div className={styles.toolbar}>
        <div className={styles.searchHead}>
          <label htmlFor="loader-search">Find a loader</label>
          <p>
            {items.length} of {catalog.length}
          </p>
        </div>
        <input
          id="loader-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className={styles.letters} aria-label="Jump to a letter">
          {LETTERS.map((letter) => (
            <button
              key={letter}
              type="button"
              className={styles.letter}
              disabled={!present.has(letter)}
              onClick={() => jumpTo(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className={styles.empty}>No loaders match that search.</p>
      ) : (
        <ul className={styles.tileGrid}>
          {items.map((item) => {
            const Active = item.Component;
            const pressed = selected?.id === item.id;
            return (
              <li key={item.id} id={`loader-${item.id}`}>
                <button
                  type="button"
                  className={styles.tile}
                  aria-pressed={pressed}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span aria-hidden="true">
                    <Active size={36} label={item.name} />
                  </span>
                  <span className={styles.tileName}>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selected ? (
        <aside className={styles.detail} aria-label={selected.name}>
          <DetailGraphic component={selected.Component} label={selected.name} />
          <h3 className={styles.name}>{selected.name}</h3>
          <p className={styles.use}>{selected.use}</p>
          <pre className={styles.code}>
            <code>{selected.snippet}</code>
          </pre>
          <CopyButton
            key={selected.id}
            code={sources[selected.id] ?? ""}
            label={selected.fileName}
          />
        </aside>
      ) : null}
    </div>
  );
}
