document.addEventListener("DOMContentLoaded", function () {
  const steps = document.querySelectorAll(".step");
  const indicators = document.querySelectorAll(".step-indicator");

  let currentStep = 0;

  let formData = {
    name: "",
    email: "",
    address: ""
  };

  // Check if data exists in LocalStorage
  const savedData = localStorage.getItem("multiStepFormData");
  if (savedData) {
    formData = JSON.parse(savedData);
    showResult();
    return; // Stop normal form flow
  }

  function showStep(stepIndex) {
    steps.forEach((step, index) => {
      step.classList.remove("active");
      indicators[index].classList.remove("active");

      if (index === stepIndex) {
        step.classList.add("active");
        indicators[index].classList.add("active");
      }
    });
  }

  function validateStep(stepIndex) {
    if (stepIndex === 0) {
      const name = document.getElementById("name").value.trim();
      if (name === "") {
        document.getElementById("error-step-1").style.display = "block";
        return false;
      }
      document.getElementById("error-step-1").style.display = "none";
      formData.name = name;
    }

    if (stepIndex === 1) {
      const email = document.getElementById("email").value.trim();
      if (email === "" || !email.includes("@")) {
        document.getElementById("error-step-2").style.display = "block";
        return false;
      }
      document.getElementById("error-step-2").style.display = "none";
      formData.email = email;
    }

    if (stepIndex === 2) {
      const address = document.getElementById("address").value.trim();
      if (address === "") {
        document.getElementById("error-step-3").style.display = "block";
        return false;
      }
      document.getElementById("error-step-3").style.display = "none";
      formData.address = address;
    }

    return true;
  }

  function showResult() {
    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
      <h3>Form Submitted Successfully!</h3>
      <p><strong>Name:</strong> ${formData.name}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Address:</strong> ${formData.address}</p>
      <button id="resetForm">Reset Form</button>
    `;

    document.getElementById("multiStepForm").querySelectorAll(".step, .progress").forEach(el => {
      el.style.display = "none";
    });

    // Reset button
    document.getElementById("resetForm").addEventListener("click", function () {
      localStorage.removeItem("multiStepFormData");
      location.reload();
    });
  }

  // Buttons events
  document.getElementById("nextBtn1").addEventListener("click", function () {
    if (validateStep(0)) {
      currentStep = 1;
      showStep(currentStep);
    }
  });

  document.getElementById("prevBtn2").addEventListener("click", function () {
    currentStep = 0;
    showStep(currentStep);
  });

  document.getElementById("nextBtn2").addEventListener("click", function () {
    if (validateStep(1)) {
      currentStep = 2;
      showStep(currentStep);
    }
  });

  document.getElementById("prevBtn3").addEventListener("click", function () {
    currentStep = 1;
    showStep(currentStep);
  });

  document.getElementById("submitBtn").addEventListener("click", function () {
    if (validateStep(2)) {
      // Save to LocalStorage
      localStorage.setItem("multiStepFormData", JSON.stringify(formData));

      console.log("Saved Data:", formData);

      showResult();
    }
  });
});




//****------optimaized-----****

{
  document.addEventListener("DOMContentLoaded", () => {
  // 1. SELECT DOM ELEMENTS
  // We store these in variables so we don't search the HTML every time we need them.
  const steps = document.querySelectorAll(".step");
  const indicators = document.querySelectorAll(".step-indicator");
  const formContainer = document.getElementById("multiStepForm");
  const resultDiv = document.getElementById("result");

  // Object to hold user input data
  let formData = { name: "", email: "", address: "" };

  /* --------------------------------------------------------
     2. CHECK LOCAL STORAGE
     If the user previously filled this form, restore it immediately
     and skip to the result screen.
  -------------------------------------------------------- */
  const savedData = localStorage.getItem("multiStepFormData");
  if (savedData) {
    // Copy saved data into our formData object
    Object.assign(formData, JSON.parse(savedData));
    showResult(); // Jump straight to success screen
    return; // Stop the script here; don't run the form setup
  }

  /* --------------------------------------------------------
     3. UPDATE UI HELPER
     Hides all steps, then shows only the one requested.
  -------------------------------------------------------- */
  const updateUI = (index) => {
    // Loop through all steps...
    steps.forEach((el, i) => {
      // 'toggle' is cleaner than add/remove.
      // If the index matches (i === index), add 'active'. Else remove it.
      el.classList.toggle("active", i === index);
    });
    // Do the same for the progress indicators (circles/numbers)
    indicators.forEach((el, i) => el.classList.toggle("active", i === index));
  };

  /* --------------------------------------------------------
     4. GENERIC VALIDATION FUNCTION
     Checks the input for the specific step index (0, 1, or 2).
  -------------------------------------------------------- */
  const validate = (stepIndex) => {
    // Array of field IDs matching the step order
    const fields = ["name", "email", "address"];
    const id = fields[stepIndex]; // Get the ID (e.g., "email")
    const val = document.getElementById(id).value.trim(); // Get value and remove spaces

    /* DYNAMIC VALIDATION:
       If step 1 (Email), check for "@". 
       Otherwise, just check if it's not empty.
       Syntax: condition ? valueIfTrue : valueIfFalse
    */
    const isValid = stepIndex === 1 ? val.includes("@") : val !== "";
    
    // Find the error message div (e.g., error-step-2) using Template Literals
    const errorDiv = document.getElementById(`error-step-${stepIndex + 1}`);
    
    // Show error if invalid, hide if valid
    errorDiv.style.display = isValid ? "none" : "block";
    
    // If valid, save the clean data to our object
    if (isValid) formData[id] = val;
    
    // Return true/false to let the caller know if they can proceed
    return isValid;
  };

  /* --------------------------------------------------------
     5. SHOW RESULT SCREEN
     Hides form and displays success message.
  -------------------------------------------------------- */
  const showResult = () => {
    // Hide the steps and the progress bar
    formContainer.querySelectorAll(".step, .progress").forEach(el => el.style.display = "none");
    
    // Make the result container visible
    resultDiv.style.display = "block";
    
    // Inject HTML for the result and the Reset button
    resultDiv.innerHTML = `
      <h3>Form Submitted Successfully!</h3>
      <p><strong>Name:</strong> ${formData.name}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Address:</strong> ${formData.address}</p>
      <button id="resetForm">Reset Form</button>
    `;
  };

  /* --------------------------------------------------------
     6. ACTION MAP
     This object maps Button IDs to the functions they should run.
     This replaces 5 separate event listeners.
  -------------------------------------------------------- */
  const actions = {
    // Validate Step 0; if true, go to Step 1
    nextBtn1: () => validate(0) && updateUI(1),
    
    // Simply go back to Step 0
    prevBtn2: () => updateUI(0),
    
    // Validate Step 1; if true, go to Step 2
    nextBtn2: () => validate(1) && updateUI(2),
    
    // Simply go back to Step 1
    prevBtn3: () => updateUI(1),
    
    // Validate Step 2; if true, save to LocalStorage and show result
    submitBtn: () => {
      if (validate(2)) {
        localStorage.setItem("multiStepFormData", JSON.stringify(formData));
        showResult();
      }
    },
    
    // Clear storage and reload the page
    resetForm: () => {
      localStorage.removeItem("multiStepFormData");
      location.reload();
    }
  };

  /* --------------------------------------------------------
     7. GLOBAL EVENT DELEGATION
     Instead of attaching a listener to every button, we attach ONE
     listener to the document. When clicked, we check WHAT was clicked.
  -------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    // e.target.id gets the ID of the element clicked.
    // 'actions[e.target.id]' looks up that ID in our map above.
    if (actions[e.target.id]) {
      actions[e.target.id](); // Run the corresponding function
    }
    // NOTE: This even works for the dynamic 'resetForm' button
    // created inside showResult() because we are listening globally!
  });
});
}