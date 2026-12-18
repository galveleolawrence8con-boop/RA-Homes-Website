import express, { type ErrorRequestHandler } from "express";
import { inquiryRouter } from "./routes/inquiries.js";

const app = express();
const port = 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "64kb" }));
app.use("/api/inquiries", inquiryRouter);
app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API route not found." });
});

const handleErrors: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  const status =
    typeof error === "object" && error !== null && "status" in error && typeof error.status === "number"
      ? error.status
      : 500;
  const message = status === 413 ? "The inquiry is too large. Please shorten it and try again." : "The inquiry could not be saved locally.";

  if (status >= 500) console.error("Local inquiry save failed.", error);
  response.status(status).json({ error: message });
};

app.use(handleErrors);
app.listen(port, "127.0.0.1", () => {
  console.log(`RA Home inquiry server listening at http://127.0.0.1:${port}`);
});
