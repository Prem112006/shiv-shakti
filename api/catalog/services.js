export default function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  res.status(200).json({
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
}
