const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("networking", {
    title: "Networking | ATCC",
    page: "networking",
    user: req.user || null,
  });
});

module.exports = router;
