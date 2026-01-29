const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// 🔁 This is your dynamic link
let targetURL = "https://google.com";

app.get("/qr", (req, res) => {
  res.redirect(targetURL);
});

// (Optional) Change link without redeploying
app.get("/update", (req, res) => {
  const newURL = req.query.url;
  if (!newURL) return res.send("URL missing");

  targetURL = newURL;
  res.send("QR destination updated successfully");
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
