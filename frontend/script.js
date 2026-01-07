document.addEventListener("DOMContentLoaded", function () {
  const heightInput = document.getElementById("height");
  const weightInput = document.getElementById("weight");
  const bmiInput = document.getElementById("bmi");
  const vitalsForm = document.getElementById("vitalsForm");

  function calculateBMI() {
    const h = heightInput.value / 100;
    const w = weightInput.value;
    if (h && w) {
      const bmi = w / (h * h);
      bmiInput.value = bmi.toFixed(2);
      return bmi;
    }
    return null;
  }

  heightInput.addEventListener("input", calculateBMI);
  weightInput.addEventListener("input", calculateBMI);

  vitalsForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const bmi = calculateBMI();
    let patient = JSON.parse(localStorage.getItem("currentPatient"));

    patient.vitals.push({
      date: new Date().toISOString().split("T")[0],
      bmi: bmi
    });

    localStorage.setItem("currentPatient", JSON.stringify(patient));

    if (bmi <= 25) {
      window.location.href = "general-assessment.html";
    } else {
      window.location.href = "overweight-assessment.html";
    }
  });
});

