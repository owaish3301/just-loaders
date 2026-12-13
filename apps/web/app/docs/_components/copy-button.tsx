"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "../../analytics";
import styles from "../docs.module.css";

type CopyButtonProps = {
  code: string;
  label?: string;
  idleText?: string;
  copiedText?: string;
};

export function CopyButton({
  code,
  label = "code",
  idleText = "Copy",
  copiedText = "Copied",
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleCopy() {
    const finish = (next: "copied" | "failed") => {
      setStatus(next);
      if (next === "copied") {
        trackEvent("code_copied", { label, source: "docs" });
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setStatus("idle");
      }, 1800);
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
      () => finish("copied"),
      () => {
        try {
          fallback();
          finish("copied");
        } catch {
          finish("failed");
        }
      },
    );
  }

  const text =
    status === "failed"
      ? "Copy failed"
      : status === "copied"
        ? copiedText
        : idleText;

  return (
    <button
      type="button"
      className={styles.copyBtn}
      data-copied={status === "copied" ? "true" : undefined}
      aria-label={`${text} ${label}`}
      onClick={handleCopy}
    >
      {text}
    </button>
  );
}
