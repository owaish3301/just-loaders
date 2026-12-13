"use client";

import { useEffect, useMemo, useState } from "react";
import { trackEvent } from "./analytics";
import { catalog } from "./catalog";
import { CopyButton } from "./copy-button";
import styles from "./page.module.css";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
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
  return `import { ${name} } from "./${importName}";\n\n<${name} ${props.join(" ")} />`;
}

export function LoaderBrowser({ sources }: { sources: Record<string, string> }) {
  const sortedCatalog = useMemo(
    () => catalog.slice().sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(sortedCatalog[0]?.id ?? "");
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

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return sortedCatalog;
    return sortedCatalog.filter(
      (item) =>
        item.name.toLowerCase().includes(needle) ||
        item.fileName.toLowerCase().includes(needle) ||
        item.use.toLowerCase().includes(needle),
    );
  }, [query, sortedCatalog]);

  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const present = new Set(items.map((item) => item.name[0]?.toUpperCase()));

  function selectLoader(id: string) {
    setSelectedId(id);
    trackEvent("loader_selected", { id });
    const url = new URL(window.location.href);
    url.searchParams.set("loader", id);
    window.history.replaceState(null, "", url.toString());
  }

  function jumpTo(letter: string) {
    const match = items.find((item) => item.name[0]?.toUpperCase() === letter);
    if (!match) return;
    selectLoader(match.id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`loader-${match.id}`)?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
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
          placeholder="Search by name or use case..."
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
                  onClick={() => selectLoader(item.id)}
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

      {selected && SelectedComponent ? (
        <aside className={styles.detail} aria-label={selected.name}>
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

          <div className={styles.fileActions}>
            <CopyButton
              key={selected.id}
              code={sourceCode}
              label={selected.fileName}
              idleText={`Copy ${selected.fileName}`}
              copiedText={`Copied ${selected.fileName}`}
            />
            <button
              type="button"
              className={styles.sourceToggle}
              aria-expanded={showSource}
              onClick={() => setShowSource((prev) => !prev)}
            >
              {showSource ? "Hide" : "View"}
            </button>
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
        </aside>
      ) : null}
    </div>
  );
}
