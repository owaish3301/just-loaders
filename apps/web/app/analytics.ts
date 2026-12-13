import { captureEvent } from "./posthog-client";

export function trackEvent(
  event: string,
  properties?: Record<string, string | number | boolean>,
) {
  captureEvent(event, properties);
}
