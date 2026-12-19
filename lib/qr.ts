import { createHash } from "node:crypto";

export const TTL_SECONDS = 90 * 24 * 60 * 60;
export const ID_RE = /^[A-Za-z0-9_-]{10}$/;
const MAX_URL_LENGTH = 2048;

// Same URL always maps to the same ID, so re-generating revives an expired QR.
// ponytail: 60-bit hash, collisions negligible below ~1e8 links; lengthen if it ever matters.
export function toId(url: string): string {
  return createHash("sha256").update(url).digest("base64url").slice(0, 10);
}

/** Returns a normalized http(s) URL, or null if the input is not acceptable. */
export function parseUrl(input: unknown, ownHost?: string): string | null {
  if (typeof input !== "string" || input.length > MAX_URL_LENGTH) return null;
  let u: URL;
  try {
    u = new URL(input.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  if (ownHost && u.host === ownHost) return null; // no redirect loops
  return u.toString();
}
