import posthog from "posthog-js";

const posthogKey =
  process.env.NEXT_PUBLIC_POSTHOG_KEY ??
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

const uiHost = (
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.posthog.com"
).replace(".i.posthog.com", ".posthog.com");

if (posthogKey) {
  posthog.init(posthogKey, {
    api_host: "/_ph",
    ui_host: uiHost,
    defaults: "2026-08-30",
    person_profiles: "identified_only",
  });
}
