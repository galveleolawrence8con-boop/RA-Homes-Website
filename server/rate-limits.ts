import { rateLimit, type Store } from "express-rate-limit";

function positiveInteger(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > 2_147_483_647) {
    throw new Error(name + " must be a positive integer up to 2147483647.");
  }
  return value;
}

export function createRateLimits(stores: { api?: Store; inquiry?: Store } = {}) {
  const apiWindow = positiveInteger("API_RATE_WINDOW_MS", 60_000);
  const inquiryWindow = positiveInteger("INQUIRY_RATE_WINDOW_MS", 900_000);
  const limiter = (windowMs: number, limit: number, store?: Store) => rateLimit({
    windowMs,
    limit,
    store,
    // Express ignores forwarded addresses unless an explicit proxy allowlist is configured.
    validate: { xForwardedForHeader: false },
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler(_request, response) {
      const seconds = Number(response.getHeader("Retry-After")) || Math.ceil(windowMs / 1000);
      const minutes = Math.ceil(seconds / 60);
      const retry = seconds < 60 ? "less than a minute" : minutes === 1 ? "1 minute" : minutes + " minutes";
      response.status(429).json({ error: "Too many requests. Please try again in " + retry + "." });
    },
  });

  return {
    api: limiter(apiWindow, positiveInteger("API_RATE_LIMIT", 100), stores.api),
    inquiry: limiter(inquiryWindow, positiveInteger("INQUIRY_RATE_LIMIT", 5), stores.inquiry),
  };
}
