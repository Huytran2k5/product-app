const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from AWS Product App!");
});

app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Phone", price: 800 }
  ]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

