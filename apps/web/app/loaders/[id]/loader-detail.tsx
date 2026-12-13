"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CopyButton } from "../../copy-button";
import {
  LOADER_IMPORTERS,
  buildSnippet,
  downloadSource,
  type LoaderComponent,
} from "../../loader-utils";
import styles from "../../page.module.css";
import pageStyles from "./loader-page.module.css";

const SIZES = [16, 24, 36, 64, 88] as const;
const SPEEDS = [0.6, 1, 1.5] as const;
const SWATCHES = [
  { label: "Inherit text color", value: "currentColor" },
  { label: "Cobalt", value: "#1d4ed8" },
  { label: "Emerald", value: "#047857" },
  { label: "Amber", value: "#b45309" },
  { label: "Crimson", value: "#be123c" },
] as const;

export function LoaderDetail({
  id,
  name,
  fileName,
  sourceCode,
  curlCommand,
  fallbackPreview,
}: {
  id: string;
  name: string;
  fileName: string;
  sourceCode: string;
  curlCommand: string;
  fallbackPreview: ReactNode;
}) {
  const [Component, setComponent] = useState<LoaderComponent | null>(null);
  const [size, setSize] = useState<number>(64);
  const [speed, setSpeed] = useState<number>(1);
  const [color, setColor] = useState<string>("currentColor");
  const [surface, setSurface] = useState<"light" | "dark">("light");
  const [paused, setPaused] = useState(false);
  const [showSource, setShowSource] = useState(false);

  useEffect(() => {
    let active = true;
    const importer = LOADER_IMPORTERS[id];
    if (!importer) return;
    void importer().then((Loaded) => {
      if (active) setComponent(() => Loaded);
    });
    return () => {
      active = false;
    };
  }, [id]);

  const snippet = buildSnippet(name, fileName, {
    size,
    color,
    speed,
    paused,
  });

  return (
    <div className={pageStyles.grid}>
      <div className={pageStyles.panel}>
        <div
          className={`${
            surface === "dark" ? `${styles.stage} ${styles.stageDark}` : styles.stage
          } ${pageStyles.stageWrap}`}
        >
          {Component ? (
            <Component
              size={size}
              color={color}
              speed={speed}
              paused={paused}
              label={name}
            />
          ) : (
            fallbackPreview
          )}
        </div>

        <div className={styles.detailHead}>
          <div>
            <p className={styles.snippetMeta}>{fileName}</p>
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
      </div>

      <div className={pageStyles.panel}>
        <div className={styles.inspectorStep}>
          <div className={styles.inspectorStepHead}>
            <span className={styles.inspectorStepTitle}>
              Step 1 — Add <code>{fileName}</code> to your project
            </span>
            <span className={styles.inspectorStepHint}>
              e.g. <code>components/loaders/{fileName}</code>
            </span>
          </div>

          <div className={styles.fileActions}>
            <CopyButton
              code={sourceCode}
              label={fileName}
              idleText={`Copy ${fileName}`}
              copiedText={`Copied ${fileName}`}
            />
            <div className={styles.secondaryActions}>
              <button
                type="button"
                className={styles.secondaryAction}
                onClick={() => downloadSource(fileName, sourceCode)}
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

          <div className={styles.snippetBox}>
            <div className={styles.snippetHead}>
              <span className={styles.snippetTitle}>Terminal</span>
              <CopyButton
                code={curlCommand}
                label="curl command"
                idleText="Copy"
                copiedText="Copied"
                variant="compact"
              />
            </div>
            <pre className={styles.code}>
              <code>{curlCommand}</code>
            </pre>
          </div>

          {showSource ? (
            <div className={styles.sourceBox}>
              <div className={styles.snippetHead}>
                <span className={styles.snippetTitle}>{fileName}</span>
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
      </div>
    </div>
  );
}
