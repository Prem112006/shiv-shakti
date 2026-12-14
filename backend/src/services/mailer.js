import nodemailer from "nodemailer";

function getSmtpConfig() {
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
      : port === 465;
  const user = (process.env.SMTP_USER || "").trim();
  // Gmail App Passwords are often copied as 4x4 groups with spaces; strip whitespace safely
  const rawPass = (process.env.SMTP_PASS || "").trim();
  const pass = host.includes("gmail") ? rawPass.replace(/\s+/g, "") : rawPass;
  const to = (process.env.SMTP_TO || user || "shivshaktienterprise2101@gmail.com").trim();

  return { host, port, secure, user, pass, to };
}

export function isSmtpConfigured() {
  const { user, pass } = getSmtpConfig();
  return Boolean(user && pass);
}

function createTransporter() {
  const { host, port, secure, user, pass } = getSmtpConfig();
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function verifySmtp() {
  if (!isSmtpConfigured()) {
    console.log(
      "SMTP email: not configured (set SMTP_USER and SMTP_PASS in backend/.env to enable direct email)"
    );
    return false;
  }

  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log("SMTP email: connected and ready to send inquiries");
    return true;
  } catch (err) {
    console.warn("SMTP email warning:", err?.message || err);
    return false;
  }
}

export async function sendInquiryEmail(inquiry) {
  const { user, to } = getSmtpConfig();
  const transporter = createTransporter();

  const subject = `New ${inquiry.projectType} Inquiry — ${inquiry.serviceRequired} (${inquiry.fullName})`;

  const text = [
    "New Inquiry from Shiv Shakti Enterprise Website",
    "--------------------------------------------------",
    `Full Name:        ${inquiry.fullName}`,
    `Phone / WhatsApp: ${inquiry.phone}`,
    `Email:            ${inquiry.email || "Not provided"}`,
    `Project Type:     ${inquiry.projectType}`,
    `Service Required: ${inquiry.serviceRequired}`,
    `Submitted At:     ${inquiry.createdAt}`,
    "",
    "Message / Project Details:",
    inquiry.message,
  ].join("\n");

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;background:#FAF7F2;border:1px solid #d9a441;border-radius:12px;overflow:hidden;">
      <div style="background:#1F1A17;padding:20px 24px;border-bottom:3px solid #B7791F;">
        <h2 style="margin:0;color:#D9A441;font-size:20px;">Shiv Shakti Enterprise</h2>
        <p style="margin:4px 0 0;color:#FAF7F2;font-size:13px;">New Website Furniture Inquiry</p>
      </div>
      <div style="padding:24px;color:#1F1A17;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#8A5A14;font-weight:600;width:155px;">Full Name</td><td style="padding:8px 0;">${escapeHtml(inquiry.fullName)}</td></tr>
          <tr><td style="padding:8px 0;color:#8A5A14;font-weight:600;">Phone / WhatsApp</td><td style="padding:8px 0;">${escapeHtml(inquiry.phone)}</td></tr>
          <tr><td style="padding:8px 0;color:#8A5A14;font-weight:600;">Email</td><td style="padding:8px 0;">${escapeHtml(inquiry.email || "Not provided")}</td></tr>
          <tr><td style="padding:8px 0;color:#8A5A14;font-weight:600;">Project Type</td><td style="padding:8px 0;">${escapeHtml(inquiry.projectType)}</td></tr>
          <tr><td style="padding:8px 0;color:#8A5A14;font-weight:600;">Service Required</td><td style="padding:8px 0;">${escapeHtml(inquiry.serviceRequired)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px 16px;background:#ffffff;border:1px solid #e7d9c2;border-radius:8px;">
          <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#8A5A14;font-weight:600;">Project Details</p>
          <p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;">${escapeHtml(inquiry.message)}</p>
        </div>
      </div>
    </div>
  `;

  return transporter.sendMail({
    from: `"Shiv Shakti Enterprise Website" <${user}>`,
    to,
    replyTo: inquiry.email || undefined,
    subject,
    text,
    html,
  });
}
