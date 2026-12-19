import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Vercel Marketplace integration was added with the "QRPOP_" prefix; local dev uses the Upstash names.
const env = process.env;
export const redis = new Redis({
  url: env.QRPOP_KV_REST_API_URL ?? env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL,
  token: env.QRPOP_KV_REST_API_TOKEN ?? env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN,
});

export const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "1 m"),
  prefix: "rl",
});
