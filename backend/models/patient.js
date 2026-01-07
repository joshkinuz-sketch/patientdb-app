const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  patientId: { type: String, unique: true },
  firstName: String,
  lastName: String,
  dob: Date,
  gender: String,
  registrationDate: Date
});

module.exports = mongoose.model("Patient", PatientSchema);