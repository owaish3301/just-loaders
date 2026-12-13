"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Spinner } from "@repo/ui/loaders/spinner";
import { trackEvent } from "./analytics";
import { catalogMeta, type LoaderCategory } from "./catalog-meta";
import { CopyButton } from "./copy-button";
import {
  LOADER_IMPORTERS,
  buildSnippet,
  downloadSource,
  type LoaderComponent,
} from "./loader-utils";
import styles from "./page.module.css";

const componentCache: Record<string, LoaderComponent> = {
  spinner: Spinner,
};

const CATEGORIES: readonly ("All" | LoaderCategory)[] = [
  "All",
  "Core",
  "AI & Agents",
  "Process",
  "Playful",
];
const SIZES = [16, 24, 36, 64, 88] as const;
const SPEEDS = [0.6, 1, 1.5] as const;
const SWATCHES = [
  { label: "Inherit text color", value: "currentColor" },
  { label: "Cobalt", value: "#1d4ed8" },
  { label: "Emerald", value: "#047857" },
  { label: "Amber", value: "#b45309" },
  { label: "Crimson", value: "#be123c" },
] as const;

type LoaderSourcesPayload = {
  shell: string;
  loaders: Record<string, string>;
};

let cachedSourcesPromise: Promise<Record<string, string>> | null = null;

function fetchAllLoaderSources(): Promise<Record<string, string>> {
  if (cachedSourcesPromise) return cachedSourcesPromise;

  cachedSourcesPromise = fetch("/loaders.json")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load sources");
      return res.json() as Promise<LoaderSourcesPayload>;
    })
    .then(({ shell, loaders }) => {
      const assembled: Record<string, string> = {};
      for (const [id, body] of Object.entries(loaders)) {
        assembled[id] = `${shell}\n\n${body}\n`;
      }
      return assembled;
    })
    .catch((err) => {
      cachedSourcesPromise = null;
      throw err;
    });

  return cachedSourcesPromise;
}

export function LoaderBrowser({
  initialSource,
  tilePreviews,
}: {
  initialSource: { id: string; code: string };
  tilePreviews: Record<string, ReactNode>;
}) {
  const sortedCatalog = useMemo(
    () => catalogMeta.slice().sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const [components, setComponents] = useState<Record<string, LoaderComponent>>(
    () => ({ spinner: Spinner }),
  );
  const [sources, setSources] = useState<Record<string, string>>(() => ({
    [initialSource.id]: initialSource.code,
  }));
  const sourcesRef = useRef<Record<string, string>>(sources);
  const [category, setCategory] = useState<"All" | LoaderCategory>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(
    () =>
      sortedCatalog.find((item) => item.id === "spinner")?.id ??
      sortedCatalog[0]?.id ??
      "",
  );
  const detailRef = useRef<HTMLElement | null>(null);
  const [size, setSize] = useState<number>(64);
  const [speed, setSpeed] = useState<number>(1);
  const [color, setColor] = useState<string>("currentColor");
  const [surface, setSurface] = useState<"light" | "dark">("light");
  const [paused, setPaused] = useState(false);
  const [showSource, setShowSource] = useState(false);

  const ensureComponent = useCallback((id: string, syncState = true) => {
    if (componentCache[id]) {
      if (syncState) {
        setComponents((prev) =>
          prev[id] ? prev : { ...prev, [id]: componentCache[id]! },
        );
      }
      return;
    }
    const importer = LOADER_IMPORTERS[id];
    if (!importer) return;
    void importer().then((Comp) => {
      componentCache[id] = Comp;
      if (syncState) {
        setComponents((prev) => (prev[id] ? prev : { ...prev, [id]: Comp }));
      }
    });
  }, []);

  const ensureAllSources = useCallback((syncState = false) => {
    return fetchAllLoaderSources().then((loaded) => {
      const merged = { ...loaded, ...sourcesRef.current };
      sourcesRef.current = merged;
      if (syncState) {
        setSources(merged);
      }
      return merged;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      if (!cancelled) {
        void ensureAllSources(false).catch(() => {});
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(load, { timeout: 2500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const timer = window.setTimeout(load, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [ensureAllSources]);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("loader");
    if (param && sortedCatalog.some((item) => item.id === param)) {
      setSelectedId(param);
      ensureComponent(param, true);
      void ensureAllSources(true).catch(() => {});
    }

    function onSelect(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      if (sortedCatalog.some((item) => item.id === id)) {
        setSelectedId(id);
        ensureComponent(id, true);
        void ensureAllSources(true).catch(() => {});
        const url = new URL(window.location.href);
        url.searchParams.set("loader", id);
        window.history.replaceState(null, "", url.toString());
      }
    }

    window.addEventListener("ld-select-loader", onSelect);
    return () => window.removeEventListener("ld-select-loader", onSelect);
  }, [ensureAllSources, ensureComponent, sortedCatalog]);

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | LoaderCategory, number> = {
      All: sortedCatalog.length,
      Core: 0,
      "AI & Agents": 0,
      Process: 0,
      Playful: 0,
    };
    for (const item of sortedCatalog) {
      counts[item.category] += 1;
    }
    return counts;
  }, [sortedCatalog]);

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return sortedCatalog
      .filter((item) => category === "All" || item.category === category)
      .filter(
        (item) =>
          !needle ||
          item.name.toLowerCase().includes(needle) ||
          item.fileName.toLowerCase().includes(needle) ||
          item.category.toLowerCase().includes(needle) ||
          item.use.toLowerCase().includes(needle),
      );
  }, [category, query, sortedCatalog]);

  const selected = items.find((item) => item.id === selectedId) ?? items[0];

  function selectLoader(id: string) {
    setSelectedId(id);
    ensureComponent(id, true);
    if (!sources[id]) {
      if (sourcesRef.current[id]) {
        setSources(sourcesRef.current);
      } else {
        void ensureAllSources(true).catch(() => {});
      }
    }
    trackEvent("loader_selected", { id });
    const url = new URL(window.location.href);
    url.searchParams.set("loader", id);
    window.history.replaceState(null, "", url.toString());

    if (window.matchMedia("(max-width: 719px)").matches) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      detailRef.current?.scrollIntoView({
        block: "start",
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }

  const SelectedComponent = selected
    ? (components[selected.id] ?? componentCache[selected.id])
    : undefined;
  const snippet = selected
    ? buildSnippet(selected.name, selected.fileName, {
        size,
        color,
        speed,
        paused,
      })
    : "";
  const sourceCode = selected ? (sources[selected.id] ?? "") : "";

  return (
    <div className={styles.browser}>
      <div className={styles.toolbar}>
        <div className={styles.searchHead}>
          <label htmlFor="loader-search">Find a loader</label>
          <p>
            {items.length} of {catalogMeta.length}
          </p>
        </div>
        <input
          id="loader-search"
          type="search"
          placeholder="Search by name or use case (e.g. button, AI, terminal)..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div
          className={styles.categoryFilters}
          role="group"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={styles.chip}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat} ({categoryCounts[cat]})
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className={styles.empty}>No loaders match that search.</p>
      ) : (
        <ul className={styles.tileGrid}>
          {items.map((item) => {
            const pressed = selected?.id === item.id;
            return (
              <li key={item.id} id={`loader-${item.id}`}>
                <button
                  type="button"
                  className={styles.tile}
                  aria-pressed={pressed}
                  onMouseEnter={() => {
                    ensureComponent(item.id, false);
                    void ensureAllSources(false).catch(() => {});
                  }}
                  onFocus={() => {
                    ensureComponent(item.id, false);
                    void ensureAllSources(false).catch(() => {});
                  }}
                  onClick={() => selectLoader(item.id)}
                >
                  <span aria-hidden="true">{tilePreviews[item.id]}</span>
                  <span className={styles.tileName}>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selected ? (
        <aside ref={detailRef} className={styles.detail} aria-label={selected.name}>
          <div
            className={
              surface === "dark"
                ? `${styles.stage} ${styles.stageDark}`
                : styles.stage
            }
          >
            {SelectedComponent ? (
              <SelectedComponent
                size={size}
                color={color}
                speed={speed}
                paused={paused}
                label={selected.name}
              />
            ) : (
              tilePreviews[selected.id]
            )}
          </div>

          <div className={styles.detailHead}>
            <div>
              <h3 className={styles.name}>
                <Link className={styles.nameLink} href={`/loaders/${selected.id}`}>
                  {selected.name}
                </Link>
              </h3>
              <p className={styles.use}>{selected.use}</p>
            </div>
            <button
              type="button"
              className={styles.chip}
              aria-pressed={surface === "dark"}
              onClick={() =>
                setSurface((prev) => (prev === "light" ? "dark" : "light"))
              }
            >
              {surface === "dark" ? "Dark bg" : "Light bg"}
            </button>
          </div>

          <div className={styles.controls}>
            <div className={styles.controlRow}>
              <span className={styles.controlLabel}>Size</span>
              <div className={styles.chipGroup} role="group" aria-label="Size">
                {SIZES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={styles.chip}
                    aria-pressed={size === option}
                    onClick={() => setSize(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.controlRow}>
              <span className={styles.controlLabel}>Speed</span>
              <div className={styles.chipGroup} role="group" aria-label="Speed">
                {SPEEDS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={styles.chip}
                    aria-pressed={speed === option}
                    onClick={() => setSpeed(option)}
                  >
                    {option}×
                  </button>
                ))}
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={paused}
                  onClick={() => setPaused((prev) => !prev)}
                >
                  {paused ? "Play" : "Pause"}
                </button>
              </div>
            </div>

            <div className={styles.controlRow}>
              <span className={styles.controlLabel}>Color</span>
              <div className={styles.swatchGroup} role="group" aria-label="Color">
                {SWATCHES.map((swatch) => (
                  <button
                    key={swatch.value}
                    type="button"
                    className={styles.swatch}
                    aria-label={swatch.label}
                    aria-pressed={color === swatch.value}
                    onClick={() => setColor(swatch.value)}
                    style={{
                      background:
                        swatch.value === "currentColor"
                          ? "linear-gradient(135deg, var(--paper) 48%, var(--ink) 52%)"
                          : swatch.value,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className={styles.inspectorStep}>
            <div className={styles.inspectorStepHead}>
              <span className={styles.inspectorStepTitle}>
                Step 1 — Add <code>{selected.fileName}</code> to your project
              </span>
              <span className={styles.inspectorStepHint}>
                e.g. <code>components/loaders/{selected.fileName}</code>
              </span>
            </div>

            <div className={styles.fileActions}>
              <CopyButton
                key={selected.id}
                code={sourceCode}
                resolveCode={() =>
                  ensureAllSources(true).then((loaded) => loaded[selected.id] ?? "")
                }
                label={selected.fileName}
                idleText={`Copy ${selected.fileName}`}
                copiedText={`Copied ${selected.fileName}`}
              />
              <div className={styles.secondaryActions}>
                <button
                  type="button"
                  className={styles.secondaryAction}
                  onClick={() => {
                    const ready = sourceCode || sourcesRef.current[selected.id];
                    if (ready) {
                      downloadSource(selected.fileName, ready);
                      return;
                    }
                    void ensureAllSources(true).then((loaded) => {
                      const resolved = loaded[selected.id];
                      if (resolved) downloadSource(selected.fileName, resolved);
                    });
                  }}
                >
                  Download .tsx
                </button>
                <button
                  type="button"
                  className={styles.sourceToggle}
                  aria-expanded={showSource}
                  onClick={() => {
                    if (!sources[selected.id]) {
                      if (sourcesRef.current[selected.id]) {
                        setSources(sourcesRef.current);
                      } else {
                        void ensureAllSources(true).catch(() => {});
                      }
                    }
                    setShowSource((prev) => !prev);
                  }}
                >
                  {showSource ? "Hide source" : "View source"}
                </button>
              </div>
            </div>

            {showSource ? (
              <div className={styles.sourceBox}>
                <div className={styles.snippetHead}>
                  <span className={styles.snippetTitle}>{selected.fileName}</span>
                  <span className={styles.snippetMeta}>
                    {sourceCode ? `${sourceCode.split("\n").length} lines` : "Loading…"}
                  </span>
                </div>
                <pre className={styles.sourceCode}>
                  <code>{sourceCode || "Loading source…"}</code>
                </pre>
              </div>
            ) : null}
          </div>

          <div className={styles.inspectorStep}>
            <div className={styles.inspectorStepHead}>
              <span className={styles.inspectorStepTitle}>
                Step 2 — Import &amp; render
              </span>
            </div>

            <div className={styles.snippetBox}>
              <div className={styles.snippetHead}>
                <span className={styles.snippetTitle}>Usage</span>
                <CopyButton
                  key={`${selected.id}-jsx`}
                  code={snippet}
                  label="JSX"
                  idleText="Copy JSX"
                  copiedText="Copied"
                  variant="compact"
                />
              </div>
              <pre className={styles.code}>
                <code>{snippet}</code>
              </pre>
            </div>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
