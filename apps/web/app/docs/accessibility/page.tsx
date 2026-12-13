import type { Metadata } from "next";
import { CodeBlock } from "../_components/code-block";
import { DocsShell } from "../_components/docs-shell";
import styles from "../docs.module.css";

export const metadata: Metadata = {
  title: "Accessibility & Contrast",
  description:
    "Accessible status semantics, prefers-reduced-motion fallbacks, pause controls, and Windows High Contrast Mode support.",
  alternates: { canonical: "/docs/accessibility" },
};

const SHELL_MARKUP_SNIPPET = `<span
  role="status"
  className="ld-loader"
  data-paused={paused ? "true" : undefined}
>
  <span className="ld-loader__graphic" aria-hidden="true">
    {/* SVG or CSS graphic */}
  </span>
  <span className="ld-loader__label">{label}</span>
</span>`;

const REDUCED_MOTION_SNIPPET = `@media (prefers-reduced-motion: reduce) {
  .ld-loader__graphic,
  .ld-loader__graphic * {
    animation: none !important;
    transition: none !important;
  }

  .ld-loader {
    animation: ld-loader-reduced 1.6s ease-in-out infinite;
  }
}`;

const FORCED_COLORS_SNIPPET = `/* Solid CSS shapes map to CanvasText */
@media (forced-colors: active) {
  .ld-bars__bar {
    background: CanvasText;
  }
}

/* Gradient loaders preserve their gradient using CanvasText */
@media (forced-colors: active) {
  .ld-sweep {
    forced-color-adjust: none;
    background: conic-gradient(
      from 0deg,
      transparent 0deg 210deg,
      CanvasText 355deg,
      transparent 360deg
    );
  }
}`;

export default function AccessibilityPage() {
  return (
    <DocsShell>
      <p className={styles.kicker}>Guide</p>
      <h1 className={styles.pageTitle}>Accessibility &amp; Contrast</h1>
      <p className={styles.lead}>
        Every loader wraps its graphic in the shared{" "}
        <code className={styles.inlineCode}>Loader</code> shell so screen
        readers, reduced-motion preferences, and forced-color themes work out of
        the box.
      </p>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Screen reader semantics</h2>
        <p className={styles.prose}>
          The root element renders{" "}
          <code className={styles.inlineCode}>role=&quot;status&quot;</code> with
          a visually hidden text node containing{" "}
          <code className={styles.inlineCode}>label</code> (defaults to{" "}
          <code className={styles.inlineCode}>&quot;Loading&quot;</code>). The
          animated graphic sits inside an{" "}
          <code className={styles.inlineCode}>aria-hidden=&quot;true&quot;</code>{" "}
          container so assistive tech announces meaningful status text instead of
          raw SVG geometry.
        </p>
        <CodeBlock title="Rendered DOM structure" code={SHELL_MARKUP_SNIPPET} />

        <div className={styles.callout}>
          <strong>Tip for inline labels:</strong> When a loader sits right next
          to visible text (such as{" "}
          <code className={styles.inlineCode}>&lt;Spinner /&gt; Saving…</code>),
          consider whether your button or live region already announces the state
          to avoid duplicate announcements.
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Reduced motion</h2>
        <p className={styles.prose}>
          When <code className={styles.inlineCode}>prefers-reduced-motion: reduce</code>{" "}
          is active, the shell disables all spinning, bouncing, and path-travel
          keyframes on the graphic, leaves each loader in a balanced static frame,
          and applies a gentle 1.6s opacity pulse on the outer wrapper.
        </p>
        <CodeBlock
          title="Shell reduced-motion rule"
          code={REDUCED_MOTION_SNIPPET}
        />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Windows High Contrast Mode (forced-colors)
        </h2>
        <p className={styles.prose}>
          In <code className={styles.inlineCode}>forced-colors: active</code>,
          browsers automatically map SVG{" "}
          <code className={styles.inlineCode}>fill</code> and{" "}
          <code className={styles.inlineCode}>stroke</code> to{" "}
          <code className={styles.inlineCode}>CanvasText</code>, but override
          non-system CSS <code className={styles.inlineCode}>background</code>{" "}
          colors to <code className={styles.inlineCode}>Canvas</code> and strip
          CSS gradients.
        </p>
        <p className={styles.prose}>
          All CSS-background loaders (
          <code className={styles.inlineCode}>Bars</code>,{" "}
          <code className={styles.inlineCode}>Dots</code>,{" "}
          <code className={styles.inlineCode}>Grid</code>,{" "}
          <code className={styles.inlineCode}>Typing</code>,{" "}
          <code className={styles.inlineCode}>Skeleton</code>,{" "}
          <code className={styles.inlineCode}>Sweep</code>, and{" "}
          <code className={styles.inlineCode}>Dollar</code>&apos;s shadow)
          explicitly handle <code className={styles.inlineCode}>forced-colors: active</code>{" "}
          so they stay crisp against the user&apos;s high-contrast palette.
        </p>
        <CodeBlock title="forced-colors handling" code={FORCED_COLORS_SNIPPET} />
      </section>
    </DocsShell>
  );
}
