const btn = document.querySelector(".start");
const box = document.querySelector(".box");
const inner = document.querySelector(".inner");
const h2 = document.querySelector("h2");
const text = document.querySelector(".text");

let progress = 0;
let intervalId = null;

btn.addEventListener("click", () => {
  if (intervalId) return;

  // reset state
  progress = 0;
  inner.style.width = "0%";
  h2.textContent = "0%";
  text.style.display = "none";
  box.style.height = "150px";

  btn.disabled = true;
  btn.textContent = "Downloading...";

  intervalId = setInterval(() => {
    progress += Math.floor(Math.random() * 4) + 1;
    if (progress >= 100) progress = 100;

    inner.style.width = `${progress}%`;
    h2.textContent = `${progress}%`;

    if (progress === 100) {
      clearInterval(intervalId);
      intervalId = null;

      box.style.height = "175px";
      text.style.display = "block";

      btn.disabled = false;
      btn.textContent = "Download Again";
    }
  }, 80);
});
