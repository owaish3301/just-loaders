import type { Metadata } from "next";
import { CodeBlock } from "../_components/code-block";
import { DocsShell } from "../_components/docs-shell";
import { PropsPlayground } from "../_components/props-playground";
import styles from "../docs.module.css";

export const metadata: Metadata = {
  title: "Shared Props & API",
  description:
    "Complete TypeScript API, default constants, CSS variable mappings, and SSR style deduplication reference.",
  alternates: { canonical: "/docs/api" },
};

const TYPES_SNIPPET = `export const LOADER_DEFAULT_COLOR = "currentColor";
export const LOADER_DEFAULT_LABEL = "Loading";

export const LOADER_CSS_VARS = {
  size: "--loader-size",
  color: "--loader-color",
  speed: "--loader-speed",
} as const;

export type LoaderProps = {
  /** A number is pixels; a string is a CSS length passed through to \`--loader-size\`. */
  size?: number | string;
  /** Written to \`--loader-color\`. Defaults to \`"currentColor"\`. */
  color?: string;
  /** Playback speed multiplier (e.g. \`1.5\` is faster, \`0.5\` is slower). */
  speed?: number | string;
  /** Visually hidden accessible name announced by the shell. Defaults to \`"Loading"\`. */
  label?: string;
  /** When true, pauses all animations via \`data-paused="true"\`. */
  paused?: boolean;
  /** Forwarded onto the root \`role="status"\` element. */
  className?: string;
  /** Forwarded onto the root element after the loader CSS variables. */
  style?: CSSProperties;
};`;

const MONOREPO_IMPORTS_SNIPPET = `import { Synapse } from "@repo/ui/loaders/synapse";
import { Stream } from "@repo/ui/loaders/stream";
import type { LoaderProps } from "@repo/ui/shared/types";`;

export default function ApiReferencePage() {
  return (
    <DocsShell>
      <p className={styles.kicker}>Reference</p>
      <h1 className={styles.pageTitle}>Shared Props &amp; API</h1>
      <p className={styles.lead}>
        Every loader exports a single named React component accepting{" "}
        <code className={styles.inlineCode}>LoaderProps</code>. Switching
        between any two loaders requires changing only the import name.
      </p>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Props reference</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>size</code>
                </td>
                <td>
                  <code>number | string</code>
                </td>
                <td>
                  <code>&quot;1em&quot;</code>
                </td>
                <td>
                  Numbers become pixels (<code>24</code> → <code>24px</code>);
                  strings pass through to <code>--loader-size</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>color</code>
                </td>
                <td>
                  <code>string</code>
                </td>
                <td>
                  <code>&quot;currentColor&quot;</code>
                </td>
                <td>
                  Written to <code>--loader-color</code>. When set to a value
                  other than <code>currentColor</code>, also sets inline{" "}
                  <code>color</code> on the root element.
                </td>
              </tr>
              <tr>
                <td>
                  <code>speed</code>
                </td>
                <td>
                  <code>number | string</code>
                </td>
                <td>
                  <code>1</code>
                </td>
                <td>
                  Playback multiplier written to <code>--loader-speed</code>{" "}
                  (<code>0.5</code> is half speed, <code>1.5</code> is 1.5×
                  faster). Numeric values clamp at <code>0.05</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>label</code>
                </td>
                <td>
                  <code>string</code>
                </td>
                <td>
                  <code>&quot;Loading&quot;</code>
                </td>
                <td>
                  Visually hidden accessible status text inside{" "}
                  <code>.ld-loader__label</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>paused</code>
                </td>
                <td>
                  <code>boolean</code>
                </td>
                <td>
                  <code>false</code>
                </td>
                <td>
                  Sets <code>data-paused=&quot;true&quot;</code> on the root to
                  pause all animations.
                </td>
              </tr>
              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>
                  <code>string</code>
                </td>
                <td>—</td>
                <td>Appended after <code>ld-loader</code> on the root span.</td>
              </tr>
              <tr>
                <td>
                  <code>style</code>
                </td>
                <td>
                  <code>CSSProperties</code>
                </td>
                <td>—</td>
                <td>
                  Merged onto the root element after the generated{" "}
                  <code>--loader-*</code> CSS variables.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>TypeScript contract</h2>
        <CodeBlock title="shared/types.ts" code={TYPES_SNIPPET} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Monorepo package exports</h2>
        <p className={styles.prose}>
          Inside this workspace, <code className={styles.inlineCode}>@repo/ui</code>{" "}
          exposes loaders and shared utilities directly via subpath exports:
        </p>
        <CodeBlock title="Workspace imports" code={MONOREPO_IMPORTS_SNIPPET} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Test props live</h2>
        <PropsPlayground />
      </section>
    </DocsShell>
  );
}
