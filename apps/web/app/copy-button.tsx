"use client";

import { useState } from "react";
import styles from "./page.module.css";

export function CopyButton({ code, label }: { code: string; label: string }) {
  const idle = `Click to copy ${label}`;
  const [status, setStatus] = useState(idle);

  return (
    <button
      type="button"
      className={styles.copyButton}
      aria-label={status}
      onClick={() => {
        const done = (next: string) => {
          setStatus(next);
          window.setTimeout(() => setStatus(idle), 2000);
        };
        const fallback = () => {
          const area = document.createElement("textarea");
          area.value = code;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.left = "-9999px";
          document.body.append(area);
          area.select();
          const ok = document.execCommand("copy");
          area.remove();
          if (!ok) throw new Error("copy failed");
        };
        const write = navigator.clipboard?.writeText
          ? navigator.clipboard.writeText(code)
          : Promise.resolve().then(fallback);
        write.then(
          () => done("Copied. Paste the file into your project."),
          () => {
            try {
              fallback();
              done("Copied. Paste the file into your project.");
            } catch {
              done("Copy failed. Select the file name and try again.");
            }
          },
        );
      }}
    >
      {status}
    </button>
  );
}
