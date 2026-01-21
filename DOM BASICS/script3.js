let users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🖤 | not for everyone",
  },
  {
    name: "kiara mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens ☁️🖤 | late night thinker",
  },
  {
    name: "anjali singh",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "soft heart, strong boundaries 🌿 | healing era",
  },
  {
    name: "avni sharma",
    pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
    bio: "soft soul, sharp mind 🌿 | clarity over chaos",
  },
  {
    name: "kavya nair",
    pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    bio: "deep talks & deeper thoughts 🌌",
  },
  {
    name: "priya desai",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800",
    bio: "finding beauty in everyday moments ✨",
  },
];

function showUsers(arr) {
  arr.forEach(function (user) {
    // CARD
    const card = document.createElement("div");
    card.classList.add("card");

    // IMAGE
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // BLUR LAYER
    const blurLayer = document.createElement("div");
    blurLayer.style.backgroundImage = `url(${user.pic})`;
    blurLayer.classList.add("blurred-layer");

    // CONTENT
    const content = document.createElement("div");
    content.classList.add("content");

    // H3
    const h3 = document.createElement("h3");
    h3.textContent = user.name;

    // PARAGRAPH
    const p = document.createElement("p");
    p.textContent = user.bio;

    // BUILD STRUCTURE
    content.appendChild(h3);
    content.appendChild(p);

    card.appendChild(img);
    card.appendChild(blurLayer);
    card.appendChild(content);

    document.querySelector(".cards").appendChild(card);
  });
}

showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", function () {
  let newUsers = users.filter((user) => {
    // return user.name.startsWith(inp.value);
    return user.name.toLowerCase().includes(inp.value.toLowerCase().trim());

  });

  document.querySelector(".cards").innerHTML = "";
  document.querySelector(".cards").innerHTML = "";

  if (newUsers.length === 0) {
    const h2 = document.createElement("h2");
    h2.classList.add("not-found");
    h2.textContent = "Name not found!";
    document.querySelector(".cards").appendChild(h2);
  } else {
    showUsers(newUsers);
  }
});
