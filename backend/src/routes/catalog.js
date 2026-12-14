import { Router } from "express";
import { isSmtpConfigured } from "../services/mailer.js";

export const catalogRouter = Router();

catalogRouter.get("/services", (_req, res) => {
  res.json({
    success: true,
    residential: [
      "Bedroom Furniture",
      "Modular Kitchen",
      "Wardrobes",
      "Living Room Furniture",
      "TV Units",
      "Customized Home Furniture",
    ],
    commercial: [
      "Office Furniture",
      "Cafe Furniture",
      "Restaurant Furniture",
      "Commercial Interior Furniture",
      "Reception & Workstation Furniture",
      "Customized Commercial Furniture",
    ],
  });
});

// Expose public client-side Web3Forms key configured in backend/.env
// (Web3Forms free tier requires browser/client-side POST to api.web3forms.com)
catalogRouter.get("/form-config", (_req, res) => {
  const web3FormsKey = (process.env.WEB3FORMS_ACCESS_KEY || "").trim();
  res.json({
    success: true,
    smtpEnabled: isSmtpConfigured(),
    web3FormsKey,
  });
});
