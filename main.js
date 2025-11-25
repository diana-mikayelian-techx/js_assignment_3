import { increment, reset } from "./counter.js";

// DOM elements
const countDisplay = document.getElementById("count");
const incBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");

const form = document.getElementById("myForm");
const input = document.getElementById("username");
const messageBox = document.getElementById("message");

// Counter buttons
incBtn.addEventListener("click", () => {
  const newValue = increment();
  countDisplay.textContent = newValue;
});

resetBtn.addEventListener("click", () => {
  const newValue = reset();
  countDisplay.textContent = newValue;
});

//Form validation
form.addEventListener("submit", (e) => {
  e.preventDefault(); 

  const value = input.value.trim();

  if (value.length >= 3) {
    messageBox.style.color = "green";
    messageBox.textContent = `Welcome, ${value}!`;
    input.value = ""; 
  } else {
    messageBox.style.color = "red";
    messageBox.textContent = "Name must be at least 3 characters.";
  }
});
