import { Router } from "express";
import { inquirySchema } from "../validators/inquiry.js";
import { listInquiries, saveInquiry } from "../storage/inquiryStore.js";
import { isSmtpConfigured, sendInquiryEmail } from "../services/mailer.js";

export const inquiriesRouter = Router();

inquiriesRouter.post("/", async (req, res) => {
  // Silent success if honeypot is triggered by a bot
  if (typeof req.body?.website === "string" && req.body.website.trim().length > 0) {
    res.status(200).json({
      success: true,
      message: "Thank you. Your inquiry has been received.",
    });
    return;
  }

  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: "Please check the highlighted form fields.",
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const { website: _honeypot, ...cleanData } = parsed.data;
    const saved = await saveInquiry(cleanData, "contact-form");

    // Send direct email via SMTP if SMTP_USER & SMTP_PASS are configured
    if (isSmtpConfigured()) {
      try {
        await sendInquiryEmail(saved);
        res.status(201).json({
          success: true,
          emailSentVia: "smtp",
          message:
            "Thank you! Your inquiry has been emailed to Shiv Shakti Enterprise. We will reach out shortly.",
          inquiryId: saved.id,
        });
        return;
      } catch (smtpErr) {
        console.error("SMTP send failed:", smtpErr);
        res.status(502).json({
          success: false,
          savedLocally: true,
          message:
            "Your inquiry was saved, but SMTP email failed to send. Please check SMTP_USER / SMTP_PASS in backend/.env or contact us via WhatsApp.",
          inquiryId: saved.id,
        });
        return;
      }
    }

    res.status(201).json({
      success: true,
      emailSentVia: "none",
      message:
        "Thank you! Your inquiry has been saved. Our team will reach out shortly.",
      inquiryId: saved.id,
    });
  } catch (err) {
    console.error("Failed to store inquiry:", err);
    res.status(500).json({
      success: false,
      message:
        "Unable to save your inquiry right now. Please contact us via WhatsApp or phone.",
    });
  }
});

inquiriesRouter.get("/", async (req, res) => {
  const expectedKey = process.env.ADMIN_API_KEY;
  if (expectedKey) {
    const provided = req.header("x-api-key");
    if (provided !== expectedKey) {
      res.status(401).json({ success: false, message: "Unauthorized" });
      return;
    }
  }

  const inquiries = await listInquiries();
  res.json({ success: true, count: inquiries.length, inquiries });
});
