"use client";

import { useState } from "react";
import { Spinner } from "@repo/ui/loaders/spinner";
import { CopyButton } from "./copy-button";
import styles from "./page.module.css";

const exampleSnippet = `import { Spinner } from "./spinner";

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <button type="button" disabled={saving}>
      {saving ? <Spinner size={16} label="Saving" /> : null}
      {saving ? "Saving" : "Save changes"}
    </button>
  );
}`;

export function ButtonDemo() {
  const [saving, setSaving] = useState(true);

  return (
    <div className={styles.example}>
      <div className={styles.examplePreview}>
        <p className={styles.exampleCaption}>
          In a button. Click to toggle loading state.
        </p>
        <button
          type="button"
          className={styles.demoButton}
          aria-pressed={saving}
          onClick={() => setSaving((prev) => !prev)}
        >
          {saving ? <Spinner size={16} label="Saving" /> : null}
          {saving ? "Saving" : "Save changes"}
        </button>
      </div>

      <div className={styles.snippetBox}>
        <div className={styles.snippetHead}>
          <span className={styles.snippetTitle}>SaveButton.tsx</span>
          <CopyButton
            code={exampleSnippet}
            label="example"
            idleText="Copy"
            copiedText="Copied"
            variant="compact"
          />
        </div>
        <pre className={styles.code}>
          <code>{exampleSnippet}</code>
        </pre>
      </div>
    </div>
  );
}
