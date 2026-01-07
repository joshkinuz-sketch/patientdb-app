const API_URL = "http://localhost:3000/api/patients";

async function savePatient(patient) {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patient)
  });
}

async function getPatients() {
  const res = await fetch(API_URL);
  return res.json();
}
