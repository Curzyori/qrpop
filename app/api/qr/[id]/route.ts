import type { NextRequest } from "next/server";
import QRCode from "qrcode";
import { ID_RE } from "@/lib/qr";

// SVG for the short link. Deterministic, so it is cached forever at the CDN.
export async function GET(req: NextRequest, ctx: RouteContext<"/api/qr/[id]">) {
  const { id } = await ctx.params;
  if (!ID_RE.test(id)) return new Response("Not found", { status: 404 });
  const svg = await QRCode.toString(`${req.nextUrl.origin}/${id}`, { type: "svg", margin: 2 });
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
