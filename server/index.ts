import express, { type ErrorRequestHandler } from "express";
import { createInquiryRouter } from "./routes/inquiries.js";
import { createRateLimits } from "./rate-limits.js";
import { resolveInquiryFile } from "./services/inquiry-store.js";

const app = express();
const port = Number(process.env.API_PORT ?? 3000);

app.disable("x-powered-by");
const trustedProxies = process.env.TRUSTED_PROXY_ADDRESSES?.split(",").map((ip) => ip.trim()).filter(Boolean);
if (trustedProxies?.length) app.set("trust proxy", trustedProxies);
const limits = createRateLimits();
app.use("/api", (_request, response, next) => {
  response.set({ "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  next();
}, limits.api);
const inquiryFile = await resolveInquiryFile();
app.use("/api/inquiries", createInquiryRouter(limits.inquiry, inquiryFile));
app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API route not found." });
});

const handleErrors: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  const status =
    typeof error === "object" && error !== null && "status" in error && typeof error.status === "number"
      ? error.status
      : 500;
  if (status === 413) {
    response.status(413).json({ error: "The inquiry is too large. Please shorten it and try again." });
  } else if (status === 400 || status === 415) {
    response.status(status).json({ error: "The inquiry format could not be read. Please reload the form and try again." });
  } else {
    console.error("Inquiry API request failed.", error instanceof Error ? error.name : "UnknownError");
    response.status(500).json({ error: "The inquiry could not be saved. Please try again later." });
  }
};

app.use(handleErrors);
app.listen(port, "127.0.0.1", () => {
  console.log(`RA Home inquiry server listening at http://127.0.0.1:${port}`);
});
