const express = require("express");
const cors = require("cors");
const services = require("./data/services.json");

const app = express();
app.use(cors());
app.use(express.json());

// Get all services
app.get("/api/services", (req, res) => {
  res.json(services);
});

// Get service by ID
app.get("/api/services/:id", (req, res) => {
  const service = services.find(s => s.id === req.params.id);
  if (!service) return res.status(404).json({ message: "Service not found" });
  res.json(service);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
