"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { docsCatalog, type LoaderCategory } from "../_lib/catalog";
import { CopyButton } from "./copy-button";
import styles from "../docs.module.css";

const CATEGORIES: ("All" | LoaderCategory)[] = [
  "All",
  "Core",
  "AI & Agents",
  "Process",
  "Playful",
];

export function LoaderReference({
  sources,
}: {
  sources: Record<string, string>;
}) {
  const [category, setCategory] = useState<"All" | LoaderCategory>("All");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docsCatalog
      .filter((item) => category === "All" || item.category === category)
      .filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.use.toLowerCase().includes(q) ||
          item.fileName.toLowerCase().includes(q),
      );
  }, [category, query]);

  return (
    <div>
      <div className={styles.filterBar}>
        <div className={styles.chipGroup} role="group" aria-label="Category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={styles.chip}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.chipGroup}>
          <input
            type="search"
            className={styles.input}
            aria-label="Filter loaders"
            placeholder="Filter by name or use case…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            type="button"
            className={styles.chip}
            aria-pressed={dark}
            onClick={() => setDark((d) => !d)}
          >
            {dark ? "Dark preview" : "Light preview"}
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <p className={styles.callout}>No loaders match that filter.</p>
      ) : (
        <div className={styles.loaderGrid}>
          {items.map((item) => {
            const Active = item.Component;
            const source = sources[item.id] ?? "";
            return (
              <article key={item.id} className={styles.loaderCard}>
                <div className={styles.loaderTop}>
                  <div>
                    <h2 className={styles.loaderName}>
                      <Link href={`/loaders/${item.id}`}>{item.name}</Link>
                    </h2>
                    <p className={styles.loaderCategory}>{item.category}</p>
                  </div>
                  <div
                    className={
                      dark
                        ? `${styles.loaderPreview} ${styles.loaderPreviewDark}`
                        : styles.loaderPreview
                    }
                    aria-hidden="true"
                  >
                    <Active size={26} label={item.name} />
                  </div>
                </div>

                <p className={styles.loaderUse}>{item.use}</p>

                <div className={styles.loaderActions}>
                  <code className={styles.codeLabel}>{item.snippet}</code>
                  <CopyButton
                    code={source}
                    label={item.fileName}
                    idleText="Copy .tsx"
                    copiedText="Copied"
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
