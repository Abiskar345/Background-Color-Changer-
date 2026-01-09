//Starting

const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");
const reset = document.getElementById("reset");

red.addEventListener("click", () => {
  document.body.style.backgroundColor = "red";
});

green.addEventListener("click", () => {
  document.body.style.backgroundColor = "green";
});

blue.addEventListener("click", () => {
  document.body.style.backgroundColor = "blue";
});

reset.addEventListener("click", () => {
  document.body.style.backgroundColor = "#f4f4f4";
});
