import type { PostHog } from "posthog-js/dist/module.slim";

type QueuedEvent = {
  event: string;
  properties?: Record<string, string | number | boolean>;
};

type PostHogClient = Pick<PostHog, "capture" | "__loaded">;

let instance: PostHogClient | null = null;
let initPromise: Promise<void> | null = null;
const pendingEvents: QueuedEvent[] = [];

const posthogKey =
  process.env.NEXT_PUBLIC_POSTHOG_KEY ??
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

const uiHost = (
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.posthog.com"
).replace(".i.posthog.com", ".posthog.com");

function flushPending(ph: PostHogClient) {
  while (pendingEvents.length > 0) {
    const item = pendingEvents.shift();
    if (item) {
      ph.capture(item.event, item.properties);
    }
  }
}

export function initPostHog(): Promise<void> {
  if (typeof window === "undefined" || !posthogKey) {
    return Promise.resolve();
  }
  if (initPromise) return initPromise;

  initPromise = Promise.all([
    import("posthog-js/dist/module.slim"),
    import("posthog-js/dist/extension-bundles"),
  ])
    .then(([{ default: posthog }, { AnalyticsExtensions, SessionReplayExtensions }]) => {
      if (posthog.__loaded) {
        instance = posthog;
        flushPending(posthog);
        return;
      }

      posthog.init(posthogKey, {
        api_host: "/_ph",
        ui_host: uiHost,
        defaults: "2026-08-30",
        person_profiles: "identified_only",
        disable_surveys: true,
        disable_conversations: true,
        disable_product_tours: true,
        disable_web_experiments: true,
        __preview_deferred_init_extensions: true,
        __extensionClasses: {
          autocapture: AnalyticsExtensions.autocapture,
          historyAutocapture: AnalyticsExtensions.historyAutocapture,
          sessionRecording: SessionReplayExtensions.sessionRecording,
        },
        loaded(ph) {
          instance = ph;
          flushPending(ph);
        },
      } as Parameters<typeof posthog.init>[1]);
    })
    .catch(() => {
      initPromise = null;
    });

  return initPromise;
}

export function captureEvent(
  event: string,
  properties?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined" || !posthogKey) return;

  if (instance?.__loaded) {
    instance.capture(event, properties);
    return;
  }

  if (pendingEvents.length < 20) {
    pendingEvents.push({ event, properties });
  }
  void initPostHog();
}
