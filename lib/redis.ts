import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Reads UPSTASH_REDIS_REST_URL/TOKEN or KV_REST_API_URL/TOKEN (Vercel Marketplace).
export const redis = Redis.fromEnv();

export const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "1 m"),
  prefix: "rl",
});
