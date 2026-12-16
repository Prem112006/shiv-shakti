import { isSmtpConfigured } from "../../backend/src/services/mailer.js";

export default function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  const web3FormsKey = (process.env.WEB3FORMS_ACCESS_KEY || "").trim();
  res.status(200).json({
    success: true,
    smtpEnabled: isSmtpConfigured(),
    web3FormsKey,
  });
}
