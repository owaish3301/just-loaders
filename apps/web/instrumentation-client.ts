import { initPostHog } from "./app/posthog-client";

if (typeof window !== "undefined") {
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    void initPostHog();
  };

  const scheduleIdle = () => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(start, { timeout: 2500 });
    } else {
      window.setTimeout(start, 1500);
    }
  };

  if (document.readyState === "complete") {
    scheduleIdle();
  } else {
    window.addEventListener("load", scheduleIdle, { once: true });
  }

  window.addEventListener("pointerdown", start, { once: true, passive: true });
  window.addEventListener("keydown", start, { once: true, passive: true });
}
