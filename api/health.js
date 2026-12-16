export default function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  res.status(200).json({
    status: "ok",
    service: "Shiv Shakti Enterprise API",
    timestamp: new Date().toISOString(),
  });
}
