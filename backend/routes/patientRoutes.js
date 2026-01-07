const express = require("express");
const Patient = require("../models/patient");
const Vitals = require("../models/vitals");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const exists = await Patient.findOne({ patientId: req.body.patientId });
    if (exists) return res.status(400).json({ message: "Patient already exists" });

    const patient = new Patient({
      ...req.body,
      registrationDate: new Date()
    });

    await patient.save();
    res.json(patient);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/list", async (req, res) => {
  const patients = await Patient.find();
  const result = [];

  for (let p of patients) {
    const lastVitals = await Vitals.findOne({ patientId: p.patientId }).sort({ visitDate: -1 });
    if (!lastVitals) continue;

    let status = "Normal";
    if (lastVitals.bmi < 18.5) status = "Underweight";
    else if (lastVitals.bmi >= 25) status = "Overweight";

    const age = new Date().getFullYear() - new Date(p.dob).getFullYear();

    result.push({
      name: `${p.firstName} ${p.lastName}`,
      age,
      bmiStatus: status
    });
  }

  res.json(result);
});

module.exports = router;
