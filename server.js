// ==========================
// 1. IMPORT PACKAGES
// ==========================
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db"); // <-- IMPORT DB HERE

// ==========================
// 2. CREATE APP
// ==========================
const app = express();

// ==========================
// 3. MIDDLEWARE
// ==========================
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// ==========================
// VALIDATORS
// ==========================
const validateClient = (req, res, next) => {
  const { names, sex, phone, email } = req.body;

  if (!names || !sex || !phone || !email) {
    return res.status(400).json({
      message: "Names, sex, phone and email are required"
    });
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format"
    });
  }

  next();
};

// ==========================
// 4. ROUTES
// ==========================

// INSERT CLIENT
app.post("/api/clients", validateClient, (req, res) => {
  const { names, sex, address, phone, email } = req.body;
  const sql =
    "INSERT INTO clients (names, sex, address, phone, email) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [names, sex, address, phone, email], (err) => {
    if (err) return res.status(500).json({ message: "Error inserting client" });
    res.status(201).json({ message: "Client added successfully" });
  });
});

// SELECT ALL CLIENTS
app.get("/api/clients", (req, res) => {
  const sql = "SELECT * FROM clients";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching clients" });
    res.status(200).json(results);
  });
});

// UPDATE CLIENT
app.put("/api/clients/:id", validateClient, (req, res) => {
  const { id } = req.params;
  const { names, sex, address, phone, email } = req.body;
  const sql =
    "UPDATE clients SET names=?, sex=?, address=?, phone=?, email=? WHERE id=?";
  db.query(sql, [names, sex, address, phone, email, id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating client" });
    res.status(200).json({ message: "Client updated successfully" });
  });
});

// DELETE CLIENT
app.delete("/api/clients/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM clients WHERE id=?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting client" });
    res.status(200).json({ message: "Client deleted successfully" });
  });
});

// ==========================
// 5. START SERVER
// ==========================
app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});
