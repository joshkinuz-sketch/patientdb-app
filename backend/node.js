import { MongoClient } from "mongodb";

const uri = "mongodb+srv://<joshkinuz_db_user>:<Usingmongodb2026>@cluster0.abcd.mongodb.net/patientdb?retryWrites=true&w=majority";

const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("Connected to patientdb!");

    const db = client.db("patientdb");
    const patients = db.collection("patients");

    const allPatients = await patients.find().toArray();
    console.log(allPatients);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
