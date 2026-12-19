import { connection } from "next/server";
import { redis } from "@/lib/redis";

export async function GET() {
  await connection();
  const total = Number((await redis.get("stats:total")) ?? 0);
  return Response.json({ total }, { headers: { "Cache-Control": "public, s-maxage=60" } });
}
