// backend/index.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Simple logging for debugging
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  next();
});

// Routes that cover both cases (with and without /api prefix)
// Health: /health and /api/health
app.get("/health", (req, res) => res.json({ status: "ok", message: "Backend healthy (no prefix)" }));
app.get("/api/health", (req, res) => res.json({ status: "ok", message: "Backend healthy (with prefix)" }));

// API root
app.get("/api", (req, res) => res.json({ status: "ok", message: "API root (with /api)" }));
app.get("/", (req, res) => res.json({ status: "ok", message: "Backend root (no /api)" }));

// Users: both /api/users and /users supported
const users = [
  { id: 1, name: "Haider" },
  { id: 2, name: "Alvi" }
];

app.get("/api/users", (req, res) => res.json(users));
app.get("/users", (req, res) => res.json(users));

// Example param route
app.get("/api/users/:id", (req, res) => {
  const u = users.find(x => String(x.id) === req.params.id);
  if (!u) return res.status(404).json({ error: "not found" });
  res.json(u);
});
app.get("/users/:id", (req, res) => {
  const u = users.find(x => String(x.id) === req.params.id);
  if (!u) return res.status(404).json({ error: "not found" });
  res.json(u);
});

// Start
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend listening on port ${PORT}`);
});

