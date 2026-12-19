import type { NextRequest } from "next/server";
import { parseUrl, toId, TTL_SECONDS } from "@/lib/qr";
import { redis, ratelimit } from "@/lib/redis";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "anon";
  const { success } = await ratelimit.limit(ip);
  if (!success) return Response.json({ error: "Too many requests, try again in a minute." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const url = parseUrl(body?.url, req.nextUrl.host);
  if (!url) return Response.json({ error: "Invalid URL. Use a full http:// or https:// link." }, { status: 400 });

  const id = toId(url);
  const old = await redis.set(`qr:${id}`, url, { ex: TTL_SECONDS, get: true });
  if (old === null) await redis.incr("stats:total");

  const origin = req.nextUrl.origin;
  return Response.json({
    id,
    url,
    short: `${origin}/${id}`,
    qr: `${origin}/api/qr/${id}`,
    expiresIn: "90 days after last scan",
  });
}
