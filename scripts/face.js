const hat = document.querySelector("#hat");
const glasses = document.querySelector("#glasses");

const toggleHatBtn = document.querySelector("#toggleHat");
const toggleGlassesBtn = document.querySelector("#toggleGlasses");

let hatVisible = true;
let glassesVisible = true;

// 🎩 Hoed toggle
toggleHatBtn.addEventListener("click", () => {
  hatVisible = !hatVisible;
  hat.setAttribute("visible", hatVisible);
  console.log("Hoed visible:", hatVisible);
});

// 👓 Bril toggle
toggleGlassesBtn.addEventListener("click", () => {
  glassesVisible = !glassesVisible;
  glasses.setAttribute("visible", glassesVisible);
  console.log("Bril visible:", glassesVisible);
});