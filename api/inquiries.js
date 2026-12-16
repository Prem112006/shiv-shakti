import { inquirySchema } from "../backend/src/validators/inquiry.js";
import { listInquiries, saveInquiry } from "../backend/src/storage/inquiryStore.js";
import { isSmtpConfigured, sendInquiryEmail } from "../backend/src/services/mailer.js";

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, x-api-key");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method === "GET") {
    const expectedKey = process.env.ADMIN_API_KEY;
    if (expectedKey) {
      const provided = req.headers["x-api-key"];
      if (provided !== expectedKey) {
        res.status(401).json({ success: false, message: "Unauthorized" });
        return;
      }
    }
    try {
      const inquiries = await listInquiries();
      res.status(200).json({ success: true, count: inquiries.length, inquiries });
    } catch {
      res.status(200).json({ success: true, count: 0, inquiries: [] });
    }
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ success: false, message: "Method not allowed" });
    return;
  }

  const body = parseBody(req);

  // Silent success if honeypot is triggered by a bot
  if (typeof body?.website === "string" && body.website.trim().length > 0) {
    res.status(200).json({
      success: true,
      message: "Thank you. Your inquiry has been received.",
    });
    return;
  }

  const parsed = inquirySchema.safeParse(body);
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
            "SMTP email failed to send. Please check SMTP_USER and SMTP_PASS in Vercel Environment Variables or contact us via WhatsApp.",
          inquiryId: saved.id,
        });
        return;
      }
    }

    res.status(201).json({
      success: true,
      emailSentVia: "none",
      message:
        "Thank you! Your inquiry has been received. Our team will reach out shortly.",
      inquiryId: saved.id,
    });
  } catch (err) {
    console.error("Failed to process inquiry:", err);
    res.status(500).json({
      success: false,
      message:
        "Unable to save your inquiry right now. Please contact us via WhatsApp or phone.",
    });
  }
}
