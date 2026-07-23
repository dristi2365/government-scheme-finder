const form = document.getElementById("eligibilityForm");

if (form) {
  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const occupationMap = {
      "Farmer": "farmer",
      "Student": "student",
      "Business Owner": "business_owner",
      "Employee": "employee",
      "Unemployed": "unemployed"
    };

    const genderMap = {
      "Female": "female",
      "Male": "male",
      "Other": "other"
    };

    const userData = {
      age: parseInt(document.getElementById("age").value),
      income: parseInt(document.getElementById("income").value),
      occupation: occupationMap[document.getElementById("occupation").value] || "any",
      gender: genderMap[document.getElementById("gender").value] || null,
      disability: document.getElementById("disability").value === "Yes"
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
      });

      const data = await response.json();

      localStorage.setItem("matchedSchemes", JSON.stringify(data.matches));
      window.location.href = "results.html";
    } catch (error) {
      console.error("Could not reach backend:", error);
      alert("Couldn't connect to the server. Make sure the backend is running.");
    }
  });
}