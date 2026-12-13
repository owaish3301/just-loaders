"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "./analytics";
import { catalog, type LoaderCategory } from "./catalog";
import { CopyButton } from "./copy-button";
import styles from "./page.module.css";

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

function buildSnippet(
  name: string,
  fileName: string,
  options: {
    size: number;
    color: string;
    speed: number;
    paused: boolean;
  },
) {
  const importName = fileName.replace(/\.tsx$/, "");
  const props = [`size={${options.size}}`];
  if (options.color !== "currentColor") {
    props.push(`color="${options.color}"`);
  }
  if (options.speed !== 1) {
    props.push(`speed={${options.speed}}`);
  }
  if (options.paused) {
    props.push("paused");
  }
  return `// Import from wherever you saved ${fileName}\nimport { ${name} } from "./${importName}";\n\n<${name} ${props.join(" ")} />`;
}

function downloadSource(fileName: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  trackEvent("file_downloaded", { fileName });
}

export function LoaderBrowser({ sources }: { sources: Record<string, string> }) {
  const sortedCatalog = useMemo(
    () => catalog.slice().sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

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

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("loader");
    if (param && sortedCatalog.some((item) => item.id === param)) {
      setSelectedId(param);
    }

    function onSelect(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      if (sortedCatalog.some((item) => item.id === id)) {
        setSelectedId(id);
        const url = new URL(window.location.href);
        url.searchParams.set("loader", id);
        window.history.replaceState(null, "", url.toString());
      }
    }

    window.addEventListener("ld-select-loader", onSelect);
    return () => window.removeEventListener("ld-select-loader", onSelect);
  }, [sortedCatalog]);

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

  const SelectedComponent = selected?.Component;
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
            {items.length} of {catalog.length}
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
            const Active = item.Component;
            const pressed = selected?.id === item.id;
            return (
              <li key={item.id} id={`loader-${item.id}`}>
                <button
                  type="button"
                  className={styles.tile}
                  aria-pressed={pressed}
                  onClick={() => selectLoader(item.id)}
                >
                  <span aria-hidden="true">
                    <Active size={36} label={item.name} />
                  </span>
                  <span className={styles.tileName}>{item.name}</span>
                  <span className={styles.tileFile}>{item.fileName}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selected && SelectedComponent ? (
        <aside ref={detailRef} className={styles.detail} aria-label={selected.name}>
          <div
            className={
              surface === "dark"
                ? `${styles.stage} ${styles.stageDark}`
                : styles.stage
            }
          >
            <SelectedComponent
              size={size}
              color={color}
              speed={speed}
              paused={paused}
              label={selected.name}
            />
          </div>

          <div className={styles.detailHead}>
            <div>
              <h3 className={styles.name}>{selected.name}</h3>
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
                label={selected.fileName}
                idleText={`Copy ${selected.fileName}`}
                copiedText={`Copied ${selected.fileName}`}
              />
              <div className={styles.secondaryActions}>
                <button
                  type="button"
                  className={styles.secondaryAction}
                  onClick={() => downloadSource(selected.fileName, sourceCode)}
                >
                  Download .tsx
                </button>
                <button
                  type="button"
                  className={styles.sourceToggle}
                  aria-expanded={showSource}
                  onClick={() => setShowSource((prev) => !prev)}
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
                    {sourceCode.split("\n").length} lines
                  </span>
                </div>
                <pre className={styles.sourceCode}>
                  <code>{sourceCode}</code>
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
