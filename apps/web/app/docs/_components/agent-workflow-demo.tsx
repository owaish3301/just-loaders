"use client";

import { useState, type ComponentType } from "react";
import { Invoke } from "@repo/ui/loaders/invoke";
import { Read } from "@repo/ui/loaders/read";
import { Search } from "@repo/ui/loaders/search";
import { Shard } from "@repo/ui/loaders/shard";
import { Stream } from "@repo/ui/loaders/stream";
import { Synapse } from "@repo/ui/loaders/synapse";
import { Terminal } from "@repo/ui/loaders/terminal";
import { Typing } from "@repo/ui/loaders/typing";
import type { LoaderProps } from "@repo/ui/shared/types";
import { CopyButton } from "./copy-button";
import styles from "../docs.module.css";

type AgentState = {
  id: string;
  stage: string;
  loaderName: string;
  fileName: string;
  statusText: string;
  when: string;
  Component: ComponentType<LoaderProps>;
};

const AGENT_STATES: AgentState[] = [
  {
    id: "thinking",
    stage: "Reasoning",
    loaderName: "Synapse",
    fileName: "synapse",
    statusText: "Thinking through the plan…",
    when: "Before any tool call or token arrives while the model reasons across steps.",
    Component: Synapse,
  },
  {
    id: "search",
    stage: "Web search",
    loaderName: "Search",
    fileName: "search",
    statusText: "Searching web sources for Next.js 16 docs…",
    when: "While querying web search, vector retrieval, or external indexes.",
    Component: Search,
  },
  {
    id: "read",
    stage: "Reading file",
    loaderName: "Read",
    fileName: "read",
    statusText: "Reading packages/ui/src/shared/loader.tsx…",
    when: "While inspecting source files, documents, or PDFs.",
    Component: Read,
  },
  {
    id: "terminal",
    stage: "Running command",
    loaderName: "Terminal",
    fileName: "terminal",
    statusText: "Running pnpm check-types…",
    when: "While executing shell commands, tests, or builds.",
    Component: Terminal,
  },
  {
    id: "invoke",
    stage: "Tool / API call",
    loaderName: "Invoke",
    fileName: "invoke",
    statusText: "Calling MCP tool create_issue…",
    when: "Universal fallback for any MCP, function, or external API call.",
    Component: Invoke,
  },
  {
    id: "stream",
    stage: "Generating text",
    loaderName: "Stream",
    fileName: "stream",
    statusText: "Drafting response…",
    when: "Until the first token renders (or throughout buffered/collapsed generation).",
    Component: Stream,
  },
  {
    id: "typing",
    stage: "Chat reply",
    loaderName: "Typing",
    fileName: "typing",
    statusText: "Replying…",
    when: "Lightweight conversational reply indicator inside message bubbles.",
    Component: Typing,
  },
  {
    id: "media",
    stage: "Media generation",
    loaderName: "Shard",
    fileName: "shard",
    statusText: "Generating image…",
    when: "While synthesizing or processing images and media assets.",
    Component: Shard,
  },
];

export function AgentWorkflowDemo() {
  const [selectedId, setSelectedId] = useState<string>("thinking");
  const current =
    AGENT_STATES.find((s) => s.id === selectedId) ?? AGENT_STATES[0]!;
  const Active = current.Component;

  const snippet = `import { ${current.loaderName} } from "./${current.fileName}";

<div className="flex items-center gap-2 text-sm text-neutral-700">
  <${current.loaderName} size={18} label="${current.stage}" />
  <span>${current.statusText}</span>
</div>`;

  return (
    <div className={styles.playground}>
      <div className={styles.agentTranscript}>
        <div className={styles.agentRow}>
          <Active size={20} label={current.stage} />
          <span>{current.statusText}</span>
          <span className={styles.agentStepTag}>{current.loaderName}</span>
        </div>
        <p className={styles.cardText}>{current.when}</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlRow}>
          <span className={styles.controlLabel}>State</span>
          <div className={styles.chipGroup}>
            {AGENT_STATES.map((state) => (
              <button
                key={state.id}
                type="button"
                className={styles.chip}
                aria-pressed={selectedId === state.id}
                onClick={() => setSelectedId(state.id)}
              >
                {state.stage}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.codeHead}>
        <span className={styles.codeLabel}>{current.fileName}.tsx</span>
        <CopyButton code={snippet} label={`${current.loaderName} snippet`} />
      </div>
      <pre className={styles.codePre}>
        <code>{snippet}</code>
      </pre>
    </div>
  );
}
