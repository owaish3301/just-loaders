import type { Metadata } from "next";
import { AgentWorkflowDemo } from "../_components/agent-workflow-demo";
import { CodeBlock } from "../_components/code-block";
import { DocsShell } from "../_components/docs-shell";
import styles from "../docs.module.css";

export const metadata: Metadata = {
  title: "AI & Agent Patterns",
  description:
    "How to map reasoning, tool execution, web search, file reads, command runs, and text streaming to Just Loaders.",
  alternates: { canonical: "/docs/ai-patterns" },
};

const STATE_MACHINE_SNIPPET = `import { Invoke } from "./invoke";
import { Read } from "./read";
import { Search } from "./search";
import { Shard } from "./shard";
import { Stream } from "./stream";
import { Synapse } from "./synapse";
import { Terminal } from "./terminal";

type AgentPhase =
  | { type: "thinking" }
  | { type: "tool"; tool: "search" | "read" | "terminal" | "other"; label: string }
  | { type: "streaming" }
  | { type: "media" };

export function AgentStatusIndicator({ phase }: { phase: AgentPhase }) {
  switch (phase.type) {
    case "thinking":
      return <Synapse size={18} label="Agent thinking" />;
    case "tool":
      if (phase.tool === "search") return <Search size={18} label={phase.label} />;
      if (phase.tool === "read") return <Read size={18} label={phase.label} />;
      if (phase.tool === "terminal") return <Terminal size={18} label={phase.label} />;
      return <Invoke size={18} label={phase.label} />;
    case "streaming":
      return <Stream size={18} label="Generating response" />;
    case "media":
      return <Shard size={18} label="Generating media" />;
  }
}`;

export default function AiPatternsPage() {
  return (
    <DocsShell>
      <p className={styles.kicker}>Guide</p>
      <h1 className={styles.pageTitle}>AI &amp; Agent Patterns</h1>
      <p className={styles.lead}>
        Agent timelines are easier to scan when reasoning, tool calls, and text
        generation each look distinct. Eight loaders in the catalog are
        designed specifically for AI interfaces.
      </p>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Interactive state preview</h2>
        <p className={styles.prose}>
          Step through each stage of an agent run to preview the matching loader
          at compact inline scale.
        </p>
        <AgentWorkflowDemo />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>When to show Stream vs. live text</h2>
        <ul className={styles.list}>
          <li>
            <strong>Live token streaming in chat:</strong> Transition from{" "}
            <code className={styles.inlineCode}>Synapse</code> (reasoning) to{" "}
            <code className={styles.inlineCode}>Stream</code> while waiting for
            the first token, then unmount{" "}
            <code className={styles.inlineCode}>Stream</code> once live tokens
            begin rendering—or keep a compact{" "}
            <code className={styles.inlineCode}>&lt;Stream size={14} /&gt;</code>{" "}
            in a header badge or stop pill.
          </li>
          <li>
            <strong>Collapsed, off-screen, or buffered output:</strong> Keep{" "}
            <code className={styles.inlineCode}>Stream</code> running for the
            entire duration when writing a collapsed artifact card, generating
            form copy, or waiting on a buffered response.
          </li>
          <li>
            <strong>Tool execution rows:</strong> Use{" "}
            <code className={styles.inlineCode}>Search</code>,{" "}
            <code className={styles.inlineCode}>Read</code>, and{" "}
            <code className={styles.inlineCode}>Terminal</code> for recognizable
            action rows, and <code className={styles.inlineCode}>Invoke</code> as
            the universal loader for MCP servers, functions, and APIs.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Unified phase switcher</h2>
        <p className={styles.prose}>
          Map your agent runner&apos;s phase union directly to the matching
          loader component:
        </p>
        <CodeBlock
          title="AgentStatusIndicator.tsx"
          code={STATE_MACHINE_SNIPPET}
        />
      </section>
    </DocsShell>
  );
}
