import { increment, reset } from "./counter.js";

// DOM ELEMENTS
const countDisplay = document.getElementById("count");
const incBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");

const form = document.getElementById("myForm");
const input = document.getElementById("username");
const messageBox = document.getElementById("message");

// --- COUNTER BUTTONS ---
incBtn.addEventListener("click", () => {
  const newValue = increment();
  countDisplay.textContent = newValue;
});

resetBtn.addEventListener("click", () => {
  const newValue = reset();
  countDisplay.textContent = newValue;
});

// --- FORM VALIDATION ---
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  const value = input.value.trim();

  if (value.length >= 3) {
    messageBox.style.color = "green";
    messageBox.textContent = `Welcome, ${value}!`;
    input.value = ""; // clear when valid
  } else {
    messageBox.style.color = "red";
    messageBox.textContent = "Name must be at least 3 characters.";
  }
});
