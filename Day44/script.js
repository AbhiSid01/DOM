let btn = document.querySelector("button");
let box = document.querySelector(".box");
let inner = document.querySelector(".inner");
let h2 = document.querySelector("h2");
let text = document.querySelector(".text");
let a = 0;

btn.addEventListener("click", function(){
     let down = setInterval(function(){
          btn.style.pointerEvents = "none";
          a++;
          inner.style.width = `${a}%`;
          h2.textContent = `${a}%`
     },50);

     setTimeout(function(){
        clearInterval(down);
        box.style.height = "175px";
        text.style.display = "block";
     },5000)
})