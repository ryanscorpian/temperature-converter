// ===== Temperature Converter Script =====

// Calculate button event
document.getElementById("calc").addEventListener("click", () => {
  const selected = document.querySelector('input[name="unit"]:checked');

  if (selected) {
    const id = selected.getAttribute("id");
    const unitLabel = document.getElementById("unitLabel");
    const ans = document.getElementById("answer");
    const temp = Number(document.getElementById("tempInput").value);

    // °F → °C
    if (id === "ftc") {
      unitLabel.textContent = "C";
      const c = (temp - 32) / 1.8;
      ans.value = `${c.toFixed(2)}°C`;
    }
    // °C → °F
    else if (id === "ctf") {
      unitLabel.textContent = "F";
      const f = (temp * 1.8) + 32;
      ans.value = `${f.toFixed(2)}°F`;
    }
  } else {
    alert("Please select conversion type!");
  }
});

// Clear button event
document.getElementById("clear").addEventListener("click", () => {
  // Uncheck both radio buttons
  document.querySelectorAll('input[name="unit"]').forEach(radio => (radio.checked = false));

  // Clear fields
  document.getElementById("tempInput").value = "";
  document.getElementById("answer").value = "";

  // Reset label
  document.getElementById("unitLabel").textContent = "F";
});

// +/- toggle button event
document.getElementById("neg").addEventListener("click", () => {
  const input = document.getElementById("tempInput");
  if (input.value) {
    input.value = -Number(input.value);
  }
});
