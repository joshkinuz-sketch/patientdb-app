const express = require("express");
const Vitals = require("../models/vitals");

const router = express.Router();

router.post("/", async (req, res) => {
  const { height, weight } = req.body;
  const bmi = weight / Math.pow(height / 100, 2);

  const vitals = new Vitals({
    ...req.body,
    bmi
  });

  await vitals.save();
  res.json(vitals);
});

module.exports = router;
