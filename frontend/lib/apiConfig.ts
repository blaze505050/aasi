/**
 * Environment-safe API base resolution for AASI.
 * - Uses NEXT_PUBLIC_API_URL when configured (cloud backend on Railway/Fly/AWS).
 * - Uses http://127.0.0.1:8000 ONLY on local development hosts (localhost / 127.0.0.1).
 * - Returns "" on static cloud previews without a remote API URL so zero net::ERR_CONNECTION_REFUSED errors occur.
 */
export function resolveApiBase(): string {
  const envUrl = (process.env.NEXT_PUBLIC_API_URL || "").trim();
  if (envUrl) return envUrl.replace(/\/$/, "");
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return "http://127.0.0.1:8000";
    }
    return "";
  }
  return "";
}
