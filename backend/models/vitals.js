const mongoose = require("mongoose");

const VitalsSchema = new mongoose.Schema({
  patientId: String,
  visitDate: Date,
  height: Number,
  weight: Number,
  bmi: Number
});

module.exports = mongoose.model("Vitals", VitalsSchema);
