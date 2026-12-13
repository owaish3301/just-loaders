import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "./_components/code-block";
import { DocsShell } from "./_components/docs-shell";
import styles from "./docs.module.css";

export const metadata: Metadata = {
  title: "Overview & Quick Start",
  description:
    "Get started with Just Loaders: 32 zero-dependency React + SVG/CSS loaders you copy as a single file.",
  alternates: { canonical: "/docs" },
};

const QUICK_START_SNIPPET = `import { Spinner } from "./spinner";

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <button
      type="button"
      disabled={saving}
      className="inline-flex items-center gap-2 text-blue-600"
    >
      {saving ? <Spinner size={16} label="Saving changes" /> : null}
      <span>{saving ? "Saving…" : "Save changes"}</span>
    </button>
  );
}`;

const ARCHITECTURE_SNIPPET = `// Every standalone loader bundles:
// 1. LoaderProps & constants (LOADER_CSS_VARS, LOADER_DEFAULT_COLOR)
// 2. loaderCssVars() mapping props -> --loader-size / --loader-color / --loader-speed
// 3. <StyleTag id="ld-style-*" /> using React 19 href/precedence deduplication
// 4. <Loader /> shell (role="status", visually hidden label, reduced-motion)
// 5. The pure SVG/CSS loader graphic (aria-hidden="true")`;

export default function DocsHomePage() {
  return (
    <DocsShell>
      <p className={styles.kicker}>Documentation · v1</p>
      <h1 className={styles.pageTitle}>Just Loaders</h1>
      <p className={styles.lead}>
        32 zero-dependency React + SVG/CSS loaders built to be copied straight
        into your project as a single self-contained file. No package lock-in,
        no hooks, and automatic{" "}
        <code className={styles.inlineCode}>currentColor</code> inheritance.
      </p>

      <div className={styles.cardGrid}>
        <Link href="/docs/loaders" className={styles.card}>
          <h2 className={styles.cardTitle}>Browse all 32 loaders</h2>
          <p className={styles.cardText}>
            Filter by Core, AI &amp; Agents, Process, or Playful and copy any
            standalone file in one click.
          </p>
          <span className={styles.cardMeta}>Reference →</span>
        </Link>

        <Link href="/docs/ai-patterns" className={styles.card}>
          <h2 className={styles.cardTitle}>AI &amp; Agent patterns</h2>
          <p className={styles.cardText}>
            Map reasoning, web search, file reads, terminal runs, tool calls,
            and token streaming to dedicated loaders.
          </p>
          <span className={styles.cardMeta}>Interactive guide →</span>
        </Link>

        <Link href="/docs/styling" className={styles.card}>
          <h2 className={styles.cardTitle}>Styling &amp; CSS variables</h2>
          <p className={styles.cardText}>
            Style with Tailwind classes, custom CSS, or shared props mapped to{" "}
            <code>--loader-*</code> tokens.
          </p>
          <span className={styles.cardMeta}>Guide →</span>
        </Link>

        <Link href="/docs/accessibility" className={styles.card}>
          <h2 className={styles.cardTitle}>Accessibility &amp; contrast</h2>
          <p className={styles.cardText}>
            Built-in <code>role=&quot;status&quot;</code>, reduced-motion
            handling, and Windows High Contrast support.
          </p>
          <span className={styles.cardMeta}>Guide →</span>
        </Link>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Quick start</h2>
        <p className={styles.prose}>
          Just Loaders is distributed as copy-paste source rather than an npm
          dependency. Pick a loader from the{" "}
          <Link href="/docs/loaders">loader directory</Link> or the{" "}
          <Link href="/">interactive gallery</Link>, copy its standalone{" "}
          <code className={styles.inlineCode}>.tsx</code> file into your
          components folder, and render it anywhere.
        </p>

        <CodeBlock title="SaveButton.tsx" code={QUICK_START_SNIPPET} />

        <div className={styles.callout}>
          <strong>React 18 &amp; 19 compatible:</strong> Loaders render{" "}
          <code className={styles.inlineCode}>&lt;style&gt;</code> directly in
          JSX with no <code className={styles.inlineCode}>useEffect</code>{" "}
          injection and no <code className={styles.inlineCode}>&quot;use client&quot;</code>{" "}
          directive required. In React 19, <code className={styles.inlineCode}>href</code>{" "}
          and <code className={styles.inlineCode}>precedence</code> automatically
          hoist and deduplicate shared styles across instances; in React 18,
          each component compiles cleanly and renders inline styles.
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How a loader file is structured</h2>
        <p className={styles.prose}>
          Inside this monorepo, loaders live in{" "}
          <code className={styles.inlineCode}>packages/ui/src/loaders/</code>{" "}
          and share primitives from{" "}
          <code className={styles.inlineCode}>packages/ui/src/shared/</code>.
          When you copy a loader from the site or docs, the generator inlines
          that shared shell into a single portable file:
        </p>

        <CodeBlock title="Standalone bundle layout" code={ARCHITECTURE_SNIPPET} />

        <ul className={styles.list}>
          <li>
            <strong>Scoped classes:</strong> Every rule is prefixed with{" "}
            <code className={styles.inlineCode}>.ld-</code> so pasted CSS never
            collides with your application classes.
          </li>
          <li>
            <strong>Uniform API:</strong> All 32 components accept the exact
            same <code className={styles.inlineCode}>LoaderProps</code> contract.
          </li>
          <li>
            <strong>Original geometry:</strong> Pure SVG and CSS keyframes—no
            runtime animation dependencies.
          </li>
        </ul>
      </section>
    </DocsShell>
  );
}
