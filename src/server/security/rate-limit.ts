import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

let upstashLimiter: Ratelimit | null = null;

function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter) return upstashLimiter;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  upstashLimiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    prefix: "optic:waitlist",
  });

  return upstashLimiter;
}

export async function checkWaitlistRateLimit(
  identifier: string
): Promise<RateLimitResult> {
  const limiter = getUpstashLimiter();
  if (limiter) {
    try {
      const res = await limiter.limit(identifier);
      return {
        allowed: res.success,
        remaining: res.remaining,
        resetAt: res.reset,
      };
    } catch {
      // Fail open on transient Redis outage so real signups aren't blocked
      return { allowed: true, remaining: 5, resetAt: Date.now() + 3600_000 };
    }
  }

  // Local dev in-memory fallback (5 requests / hour)
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const bucket = memoryBuckets.get(identifier);

  if (!bucket || now > bucket.resetAt) {
    const resetAt = now + windowMs;
    memoryBuckets.set(identifier, { count: 1, resetAt });
    return { allowed: true, remaining: 4, resetAt };
  }

  if (bucket.count >= 5) {
    return { allowed: false, remaining: 0, resetAt: bucket.resetAt };
  }

  bucket.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, 5 - bucket.count),
    resetAt: bucket.resetAt,
  };
}
