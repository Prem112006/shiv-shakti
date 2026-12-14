import "dotenv/config";
import path from "node:path";
import fs from "node:fs";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { inquiriesRouter } from "./routes/inquiries.js";
import { catalogRouter } from "./routes/catalog.js";
import { verifySmtp } from "./services/mailer.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const FRONTEND_PORT = Number(process.env.FRONTEND_PORT) || 3000;
const FRONTEND_DIR = path.resolve(process.cwd(), "..", "frontend");
const CORS_ORIGIN =
  process.env.CORS_ORIGIN ||
  "http://localhost:3000,http://localhost:5000,http://127.0.0.1:3000,http://127.0.0.1:5000,http://127.0.0.1:5500,http://localhost:5500";

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(
  cors({
    origin: CORS_ORIGIN.split(",").map((s) => s.trim()),
    methods: ["GET", "POST", "OPTIONS"],
  })
);
app.use(express.json({ limit: "64kb" }));

// Backend API routes
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "Shiv Shakti Enterprise API",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/inquiries", inquiriesRouter);
app.use("/api/catalog", catalogRouter);

app.use("/api", (_req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found" });
});

// Serve the separate ../frontend HTML/CSS/JS folder together with the backend
if (fs.existsSync(FRONTEND_DIR)) {
  app.use(express.static(FRONTEND_DIR, { extensions: ["html"] }));

  app.use((_req, res) => {
    const notFoundPage = path.join(FRONTEND_DIR, "404.html");
    if (fs.existsSync(notFoundPage)) {
      res.status(404).sendFile(notFoundPage);
    } else {
      res.status(404).send("404 Not Found");
    }
  });
}

const primaryServer = app.listen(PORT, () => {
  console.log(`Backend API running on  http://localhost:${PORT}/api/health`);
  console.log(`Frontend running on     http://localhost:${PORT}`);
  verifySmtp();
});

primaryServer.on("error", (err) => {
  if (err?.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use by another process. Stop that process or change PORT in backend/.env.`
    );
    process.exit(1);
  }
  throw err;
});

if (FRONTEND_PORT && FRONTEND_PORT !== PORT) {
  const frontendServer = app.listen(FRONTEND_PORT, () => {
    console.log(`Frontend also open on   http://localhost:${FRONTEND_PORT}`);
  });
  frontendServer.on("error", (err) => {
    if (err?.code !== "EADDRINUSE") {
      console.warn("Secondary frontend port notice:", err.message);
    }
  });
}
