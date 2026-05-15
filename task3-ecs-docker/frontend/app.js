const express = require("express");
const app = express();
const fetch = require("node-fetch");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  const response = await fetch(`${BACKEND_URL}/process`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(req.body)
  });

  const data = await response.json();
  res.send(`Response from backend: ${data.message}`);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Frontend running on port 3000");
});