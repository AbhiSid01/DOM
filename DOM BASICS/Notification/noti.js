function createNoti(config){
      return function(noti){
        let div = document.createElement("div");
        div.classList.add("notification");
        div.textContent = noti;
        document.querySelector(".parent").appendChild(div);

        setTimeout(()=>{
            document.querySelector(".parent").removeChild(div);
        },config*1000);
      }
}

let toaster = createNoti(3);
toaster("Download Started");
setTimeout(()=>{
    toaster("This is dummy notification");
},2000)