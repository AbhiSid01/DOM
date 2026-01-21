const palette = document.querySelector(".palette");
const button = document.querySelector("#generate");
const toast = document.querySelector(".toast");

function randomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

function showColors() {
  palette.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const color = randomColor();

    const div = document.createElement("div");
    div.classList.add("color");
    div.style.background = color;
    div.textContent = color;

    div.addEventListener("click", () => {
      navigator.clipboard.writeText(color);
      showToast();
    });

    palette.appendChild(div);
  }
}

function showToast() {
  toast.style.opacity = 1;
  setTimeout(() => {
    toast.style.opacity = 0;
  }, 1200);
}

button.addEventListener("click", showColors);
