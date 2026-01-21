let btn = document.querySelector("button");
let main = document.querySelector("main");

btn.addEventListener("click", function () {
  let div = document.createElement("div");

  let x = Math.random() * 100;
  let y = Math.random() * 100;
  let rot = Math.random() * 360;
  let scl = Math.random() *3;
  let c1 = Math.floor(Math.random() * 256);
  let c2 = Math.floor(Math.random() * 256);
  let c3 = Math.floor(Math.random() * 256);

  div.style.height = "100px";
  div.style.width = "100px";
  div.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
  div.style.position = "absolute";
  div.style.top = y + "%";
  div.style.left = x + "%";
  div.style.borderRadius = "50%";
  div.style.rotate = rot + "deg";
  div.style.scale = scl;

  div.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)";

  main.appendChild(div);
});
