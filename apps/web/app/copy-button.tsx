"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "./analytics";
import styles from "./page.module.css";

type CopyButtonProps = {
  code: string;
  resolveCode?: () => Promise<string>;
  label: string;
  idleText?: string;
  copiedText?: string;
  variant?: "primary" | "compact";
};

export function CopyButton({
  code,
  resolveCode,
  label,
  idleText,
  copiedText,
  variant = "primary",
}: CopyButtonProps) {
  const idle = idleText ?? `Copy ${label}`;
  const doneText = copiedText ?? `Copied ${label}`;
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
    setFailed(false);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [code, idle]);

  function handleCopy() {
    const finish = (ok: boolean) => {
      setCopied(ok);
      setFailed(!ok);
      if (ok) {
        trackEvent("code_copied", { label, variant });
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        setFailed(false);
      }, 1800);
    };

    const writeText = (textToCopy: string) => {
      const fallback = () => {
        const area = document.createElement("textarea");
        area.value = textToCopy;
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
        ? navigator.clipboard.writeText(textToCopy)
        : Promise.resolve().then(fallback);

      write.then(
        () => finish(true),
        () => {
          try {
            fallback();
            finish(true);
          } catch {
            finish(false);
          }
        },
      );
    };

    if (!code && resolveCode) {
      resolveCode().then(writeText, () => finish(false));
      return;
    }

    writeText(code);
  }

  const text = failed ? "Copy failed" : copied ? doneText : idle;

  return (
    <button
      type="button"
      className={
        variant === "compact" ? styles.copyInlineButton : styles.copyButton
      }
      data-copied={copied ? "true" : undefined}
      aria-label={text}
      onClick={handleCopy}
    >
      {text}
    </button>
  );
}
