<div id="multiStepForm">
  <div class="progress">
    <span class="step-indicator active">Step 1</span>
    <span class="step-indicator">Step 2</span>
    <span class="step-indicator">Step 3</span>
  </div>

  <div class="step active">
    <h3>Step 1: Basic Info</h3>
    <input type="text" id="name" placeholder="Name">
    <div class="error" id="error-step-1">Please enter your name</div>
    <button type="button" id="nextBtn1">Next</button>
  </div>

  <div class="step">
    <h3>Step 2: Contact Info</h3>
    <input type="email" id="email" placeholder="Email">
    <div class="error" id="error-step-2">Please enter a valid email</div>
    <button type="button" id="prevBtn2">Previous</button>
    <button type="button" id="nextBtn2">Next</button>
  </div>

  <div class="step">
    <h3>Step 3: Address</h3>
    <input type="text" id="address" placeholder="Address">
    <div class="error" id="error-step-3">Please enter your address</div>
    <button type="button" id="prevBtn3">Previous</button>
    <button type="button" id="submitBtn">Submit</button>
  </div>

  <div id="result" style="display:none;"></div>
</div>
