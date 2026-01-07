document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    patientId: patientId.value,
    registrationDate: regDate.value,
    firstName: firstName.value,
    lastName: lastName.value,
    dob: dob.value,
    gender: gender.value
  };

  fetch("http://localhost:8080/api/patients", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => {
    if (!res.ok) throw new Error("Patient already exists");
    return res.json();
  })
  .then(() => {
    window.location.href = `vitals.html?patientId=${data.patientId}`;
  })
  .catch(err => alert(err.message));
});
