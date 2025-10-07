const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("networking", {
    title: "Networking | ATCC",
    page: "networking", // highlight nav; some scripts expect this pattern
    user: req.user || null, // harmless, keeps navbar dropdown logic happy
  });
});

module.exports = router;
