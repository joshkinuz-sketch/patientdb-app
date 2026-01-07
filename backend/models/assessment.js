const mongoose = require("mongoose");

const AssessmentSchema = new mongoose.Schema({
  patientId: String,
  visitDate: Date,
  type: String, // GENERAL or OVERWEIGHT
  generalHealth: String,
  dietHistory: Boolean,
  drugUse: Boolean,
  comments: String
});

module.exports = mongoose.model("Assessment", AssessmentSchema);
