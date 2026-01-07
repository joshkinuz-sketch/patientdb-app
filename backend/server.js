import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const app = express();
app.use(cors());
app.use(express.json());

// ⚠️ Put your username and password directly here
const uri = "mongodb+srv://yourUsername:yourPassword@cluster0.abcd.mongodb.net/patientdb?retryWrites=true&w=majority";

const client = new MongoClient(uri);
let patientsCollection;

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Connected to patientdb!");
    const db = client.db("patientdb");
    patientsCollection = db.collection("patients"); // your collection name
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}
connectDB();

// API route to get all patients
app.get("/patients", async (req, res) => {
  try {
    const patients = await patientsCollection.find().toArray();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch patients" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
