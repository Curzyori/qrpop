import type { NextRequest } from "next/server";
import { ID_RE, TTL_SECONDS } from "@/lib/qr";
import { redis } from "@/lib/redis";

const EXPIRED = `<!doctype html><meta name=viewport content="width=device-width"><title>QR expired</title>
<html lang="id"><body style="font-family:system-ui;max-width:32rem;margin:20vh auto;padding:16px;background:#f6f5f1;color:#161616">
<h1>QR ini sudah nonaktif</h1><p style="margin-top:8px;color:#5c5a55">QR ini tidak di-scan selama 90 hari. Pemilik QR bisa menyalakannya lagi dengan membuat QR dari link yang sama di <a href="/" style="color:#161616">qrpop</a>.</p>`;

export async function GET(_req: NextRequest, ctx: RouteContext<"/[id]">) {
  const { id } = await ctx.params;
  // One Redis call: read the target and push the expiry 90 days out.
  const url = ID_RE.test(id) ? await redis.getex<string>(`qr:${id}`, { ex: TTL_SECONDS }) : null;
  if (!url) return new Response(EXPIRED, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
  return new Response(null, { status: 302, headers: { Location: url, "Cache-Control": "no-store" } });
}
