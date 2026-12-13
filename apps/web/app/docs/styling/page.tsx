import type { Metadata } from "next";
import { CodeBlock } from "../_components/code-block";
import { DocsShell } from "../_components/docs-shell";
import { PropsPlayground } from "../_components/props-playground";
import styles from "../docs.module.css";

export const metadata: Metadata = {
  title: "Styling & CSS Variables",
  description:
    "How color inheritance, sizing, playback speed, and CSS custom properties work across Just Loaders.",
  alternates: { canonical: "/docs/styling" },
};

const TAILWIND_SNIPPET = `import { Orbit } from "./orbit";

// Inherits surrounding text color automatically
<p className="flex items-center gap-2 text-emerald-700">
  <Orbit />
  <span>Syncing workspace…</span>
</p>

// Or pass classes / explicit props directly
<Orbit size="1.5rem" className="text-blue-600" />
<Orbit size={28} color="#b45309" speed={1.4} />`;

const CSS_VARS_SNIPPET = `.my-loader {
  --loader-size: 28px;
  --loader-color: #1d4ed8;
  --loader-speed: 1.5;
}`;

export default function StylingPage() {
  return (
    <DocsShell>
      <p className={styles.kicker}>Guide</p>
      <h1 className={styles.pageTitle}>Styling &amp; CSS Variables</h1>
      <p className={styles.lead}>
        Loaders ship unopinionated about your CSS stack. They default to{" "}
        <code className={styles.inlineCode}>1em</code> size and{" "}
        <code className={styles.inlineCode}>currentColor</code> so they drop
        cleanly into buttons, badges, and headings.
      </p>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Interactive props preview</h2>
        <p className={styles.prose}>
          Adjust size, playback speed, color, pause state, and surface contrast
          to inspect the generated CSS variables in real time.
        </p>
        <PropsPlayground />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Color inheritance &amp; Tailwind</h2>
        <p className={styles.prose}>
          When <code className={styles.inlineCode}>color</code> is omitted, the
          shell sets <code className={styles.inlineCode}>--loader-color: currentColor</code>{" "}
          without overriding the root element&apos;s{" "}
          <code className={styles.inlineCode}>color</code> property. Any parent
          text utility (like Tailwind&apos;s{" "}
          <code className={styles.inlineCode}>text-blue-600</code>) flows
          straight into both SVG strokes/fills and CSS shapes.
        </p>
        <CodeBlock title="Tailwind & inline usage" code={TAILWIND_SNIPPET} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Custom CSS variables</h2>
        <p className={styles.prose}>
          Under the hood, every loader reads three custom properties on the root{" "}
          <code className={styles.inlineCode}>.ld-loader</code> element:
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Variable</th>
                <th>Default</th>
                <th>Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>--loader-size</code>
                </td>
                <td>
                  <code>1em</code>
                </td>
                <td>
                  Sets both width and height of the square status box. Numeric{" "}
                  <code>size</code> props convert to <code>px</code>; string
                  values pass through unchanged.
                </td>
              </tr>
              <tr>
                <td>
                  <code>--loader-color</code>
                </td>
                <td>
                  <code>currentColor</code>
                </td>
                <td>
                  Consumed by every internal SVG <code>stroke</code>/
                  <code>fill</code> and CSS <code>background</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>--loader-speed</code>
                </td>
                <td>
                  <code>1</code>
                </td>
                <td>
                  Divides animation durations and negative delays (e.g.{" "}
                  <code>calc(1.4s / var(--loader-speed, 1))</code>). Numeric
                  values are clamped to at least <code>0.05</code>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <CodeBlock title="custom-theme.css" code={CSS_VARS_SNIPPET} />
      </section>
    </DocsShell>
  );
}
