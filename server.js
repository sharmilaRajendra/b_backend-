// server.js
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 🌸 In-memory bouquet list
let bouquets = [
  { id: 1, name: "Rose Bouquet", qty: 10, price: 500 },
  { id: 2, name: "Tulip Delight", qty: 5, price: 400 },
];

// ✅ Root route (test)
app.get("/", (req, res) => {
  res.send("🌸 Bouquet Order Management API is Running Successfully!");
});

// ✅ Get all bouquets
app.get("/bouquets", (req, res) => {
  res.json(bouquets);
});

// ✅ Get a bouquet by ID
app.get("/bouquets/:id", (req, res) => {
  const id = Number(req.params.id);
  const bouquet = bouquets.find((b) => b.id === id);

  if (!bouquet) {
    return res.status(404).json({ msg: "Bouquet not found" });
  }

  res.json(bouquet);
});

// ✅ Add a new bouquet
app.post("/bouquets", (req, res) => {
  const { name, qty, price } = req.body;

  if (!name || !qty || !price) {
    return res.status(400).json({ msg: "All fields (name, qty, price) are required" });
  }

  // Automatically assign next ID
  const newBouquet = {
    id: bouquets.length ? bouquets[bouquets.length - 1].id + 1 : 1,
    name,
    qty: Number(qty),
    price: Number(price),
  };

  bouquets.push(newBouquet);
  res.status(201).json({ msg: "Bouquet added successfully", bouquets });
});

// ✅ Update an existing bouquet
app.put("/bouquets/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, qty, price } = req.body;

  const index = bouquets.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ msg: "Bouquet not found" });
  }

  bouquets[index] = {
    ...bouquets[index],
    name: name ?? bouquets[index].name,
    qty: qty ?? bouquets[index].qty,
    price: price ?? bouquets[index].price,
  };

  res.json({ msg: "Bouquet updated successfully", bouquets });
});

// ✅ Delete a bouquet
app.delete("/bouquets/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = bouquets.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ msg: "Bouquet not found" });
  }

  bouquets.splice(index, 1);
  res.json({ msg: "Bouquet deleted successfully", bouquets });
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server started successfully → http://localhost:${PORT}`);
});
