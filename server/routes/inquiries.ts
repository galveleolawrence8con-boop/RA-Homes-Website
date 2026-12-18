import { Router, type Request, type Response } from "express";
import { validateInquiry } from "../../shared/inquiry.js";
import { saveInquiry } from "../services/inquiry-store.js";

export const inquiryRouter = Router();

inquiryRouter.post("/", async (request: Request, response: Response, next) => {
  try {
    const result = validateInquiry(request.body as unknown);
    if (!result.valid) {
      response.status(400).json({ error: result.error, field: result.field });
      return;
    }

    const record = await saveInquiry(result.value);
    response.status(201).json({ reference: record.reference, submittedAt: record.submittedAt });
  } catch (error) {
    next(error);
  }
});
