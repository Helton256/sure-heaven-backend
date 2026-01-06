const express = require("express");
const Donation = require("../models/Donation");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const donation = await Donation.create(req.body);
    res.json({ message: "Donation recorded", donation });
  } catch (err) {
    res.status(500).json({ message: "Failed to save donation" });
  }
});

module.exports = router;
