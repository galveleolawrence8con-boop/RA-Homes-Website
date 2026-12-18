import { Router, json, type RequestHandler } from "express";
import { validateInquiry } from "../../shared/inquiry.js";
import { saveInquiry } from "../services/inquiry-store.js";

export function createInquiryRouter(limit: RequestHandler): Router {
  const router = Router();
  router.post("/", limit, (request, response, next) => {
    if (!request.is("application/json")) {
      response.status(415).json({ error: "Send the quotation form as JSON." });
      return;
    }
    next();
  }, json({ limit: "64kb", inflate: false }), async (request, response) => {
    const result = validateInquiry(request.body);
    if (!result.valid) {
      response.status(400).json({ error: result.error, fields: result.fields });
      return;
    }

    const record = await saveInquiry(result.value);
    response.status(201).json({ reference: record.reference, submittedAt: record.submittedAt });
  });
  return router;
}
