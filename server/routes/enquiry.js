const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {
  console.log("Received Data:", req.body);

  const { name, email, phone } = req.body || {};

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  res.status(200).json({
    success: true,
    message: "Registration submitted successfully",
  });
});

module.exports = router;