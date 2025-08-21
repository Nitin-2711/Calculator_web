const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const toggleBtn = document.getElementById("toggle-btn");
const sciSection = document.getElementById("sci-section");

let current = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;

    if (val === "AC") {
      current = "";
      display.textContent = "0";
    } else if (val === "⌫") {
      current = current.slice(0, -1);
      display.textContent = current || "0";
    } else if (val === "=") {
      try {
        current = eval(
          current.replace("×", "*")
                 .replace("÷", "/")
        ).toString();
        display.textContent = current;
      } catch {
        display.textContent = "Error";
        current = "";
      }
    } else {
      current += val;
      display.textContent = current;
    }
  });
});

toggleBtn.addEventListener("click", () => {
  sciSection.classList.toggle("hidden");
  toggleBtn.textContent = sciSection.classList.contains("hidden") ? "⬇️ More" : "⬆️ Less";
});
