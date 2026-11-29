// Fill in the two values from Supabase: Project Settings > API.
// The anon/public key is meant to be public, so it is safe to keep in GitHub.
// NEVER put your owner key or the service_role key in this file.
window.APP_CONFIG = {
  SUPABASE_URL: "https://YOUR-PROJECT.supabase.co",
  SUPABASE_ANON_KEY: "YOUR-ANON-PUBLIC-KEY",
  BUCKET: "event-media",
  MAX_MB: 50,
  FALLBACK_TITLE: "Shared album"
};
