import { Router, json, type RequestHandler } from "express";
import { validateInquiry } from "../../shared/inquiry.js";
import { saveInquiry } from "../services/inquiry-store.js";

export function createInquiryRouter(limit: RequestHandler, inquiryFile?: string): Router {
  const router = Router();
  router.get("/availability", (_request, response) => {
    response.json({ available: Boolean(inquiryFile) });
  });
  router.post("/", limit, (request, response, next) => {
    if (!request.is("application/json")) {
      response.status(415).json({ error: "Send the quotation form as JSON." });
      return;
    }
    next();
  }, json({ limit: "64kb", inflate: false }), async (request, response) => {
    if (!inquiryFile) {
      response.status(503).json({ error: "The quote form is unavailable. Please message us on Facebook." });
      return;
    }
    const result = validateInquiry(request.body);
    if (!result.valid) {
      response.status(400).json({ error: result.error, fields: result.fields });
      return;
    }

    const record = await saveInquiry(inquiryFile, result.value);
    response.status(201).json({ reference: record.reference });
  });
  return router;
}
