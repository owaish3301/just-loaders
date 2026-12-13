"use client";

import { useState } from "react";
import { Bars } from "@repo/ui/loaders/bars";
import { Orbit } from "@repo/ui/loaders/orbit";
import { Spinner } from "@repo/ui/loaders/spinner";
import { Synapse } from "@repo/ui/loaders/synapse";
import { CopyButton } from "./copy-button";
import styles from "../docs.module.css";

const DEMO_LOADERS = [
  { name: "Spinner", Component: Spinner },
  { name: "Orbit", Component: Orbit },
  { name: "Synapse", Component: Synapse },
  { name: "Bars", Component: Bars },
] as const;

const SIZES = [16, 24, 36, 56] as const;
const SPEEDS = [0.5, 1, 1.5, 2] as const;
const COLORS = [
  { label: "Inherit", value: "currentColor" },
  { label: "Cobalt", value: "#1d4ed8" },
  { label: "Emerald", value: "#047857" },
  { label: "Amber", value: "#b45309" },
] as const;

export function PropsPlayground() {
  const [loaderName, setLoaderName] =
    useState<(typeof DEMO_LOADERS)[number]["name"]>("Synapse");
  const [size, setSize] = useState<number>(36);
  const [speed, setSpeed] = useState<number>(1);
  const [color, setColor] = useState<string>("currentColor");
  const [paused, setPaused] = useState(false);
  const [dark, setDark] = useState(false);

  const selected =
    DEMO_LOADERS.find((item) => item.name === loaderName) ?? DEMO_LOADERS[0];
  const Active = selected.Component;

  const propsList = [`size={${size}}`];
  if (color !== "currentColor") propsList.push(`color="${color}"`);
  if (speed !== 1) propsList.push(`speed={${speed}}`);
  if (paused) propsList.push("paused");
  propsList.push(`label="${selected.name} loading"`);

  const snippet = `<${selected.name} ${propsList.join(" ")} />`;

  return (
    <div className={styles.playground}>
      <div className={dark ? `${styles.stage} ${styles.stageDark}` : styles.stage}>
        <Active
          size={size}
          color={color}
          speed={speed}
          paused={paused}
          label={`${selected.name} loading`}
        />
      </div>

      <div className={styles.controls}>
        <div className={styles.controlRow}>
          <span className={styles.controlLabel}>Loader</span>
          <div className={styles.chipGroup}>
            {DEMO_LOADERS.map((item) => (
              <button
                key={item.name}
                type="button"
                className={styles.chip}
                aria-pressed={loaderName === item.name}
                onClick={() => setLoaderName(item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.controlRow}>
          <span className={styles.controlLabel}>Size</span>
          <div className={styles.chipGroup}>
            {SIZES.map((value) => (
              <button
                key={value}
                type="button"
                className={styles.chip}
                aria-pressed={size === value}
                onClick={() => setSize(value)}
              >
                {value}px
              </button>
            ))}
          </div>
        </div>

        <div className={styles.controlRow}>
          <span className={styles.controlLabel}>Speed</span>
          <div className={styles.chipGroup}>
            {SPEEDS.map((value) => (
              <button
                key={value}
                type="button"
                className={styles.chip}
                aria-pressed={speed === value}
                onClick={() => setSpeed(value)}
              >
                {value}×
              </button>
            ))}
            <button
              type="button"
              className={styles.chip}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? "Paused" : "Pause"}
            </button>
          </div>
        </div>

        <div className={styles.controlRow}>
          <span className={styles.controlLabel}>Color</span>
          <div className={styles.chipGroup}>
            {COLORS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={styles.chip}
                aria-pressed={color === item.value}
                onClick={() => setColor(item.value)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className={styles.chip}
              aria-pressed={dark}
              onClick={() => setDark((d) => !d)}
            >
              {dark ? "Dark surface" : "Light surface"}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.metaStrip}>
        <span>--loader-size: {size}px</span>
        <span>--loader-color: {color}</span>
        <span>--loader-speed: {speed}</span>
        <span>data-paused: {paused ? "true" : "unset"}</span>
      </div>

      <div className={styles.codeHead}>
        <code className={styles.codeLabel}>{snippet}</code>
        <CopyButton code={snippet} label="JSX" />
      </div>
    </div>
  );
}
