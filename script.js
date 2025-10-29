const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generateBtn");

// Generate random color
function randomColor() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return "#" + hex.padStart(6, "0");
}

// Generate full palette
function generatePalette() {
  palette.innerHTML = "";
  for (let i = 0; i < 6; i++) {
    const color = randomColor();
    const div = document.createElement("div");
    div.classList.add("color");
    div.style.background = color;
    div.textContent = color;
    div.addEventListener("click", () => copyColor(color, div));
    palette.appendChild(div);
  }
}

// Copy color to clipboard
function copyColor(color, div) {
  navigator.clipboard.writeText(color);
  div.textContent = "Copied!";
  setTimeout(() => (div.textContent = color), 1000);
}

generateBtn.addEventListener("click", generatePalette);
window.onload = generatePalette;