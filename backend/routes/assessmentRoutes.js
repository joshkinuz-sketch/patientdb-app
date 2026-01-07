const express = require("express");
const Assessment = require("../models/assessment");

const router = express.Router();

router.post("/", async (req, res) => {
  const assessment = new Assessment(req.body);
  await assessment.save();
  res.json(assessment);
});

module.exports = router;
