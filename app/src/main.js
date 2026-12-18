import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

// Utilize Vite for scaffolding
// 2 themes that you can swap between using a button (light and dark or get
// creative)
// Ability to add new songs to the player
// Create a like system using sets
// Display liked songs

document.querySelector("body").classList.add("dark");

function swap() {
  if (document.querySelector("body").classList.contains("dark")) {
    document.querySelector("body").classList.remove("dark");
    document.querySelector("body").classList.add("light");
    document.querySelector("#theme").textContent.remove();
    document.querySelector("#theme").textContent.add("dark");
  } else {
    document.querySelector("body").classList.remove("light");
    document.querySelector("body").classList.add("dark");
    document.querySelector("#theme").textContent.remove();
    document.querySelector("#theme").textContent.add("light");
  }
}

document.querySelector("#theme").addEventListener("click", swap);

let song = document.querySelector("audio");
document.querySelector("form").addEventListener("submit", function (event) {
  //prevent default stops page reload on submit
  event.preventDefault();
  let audioFile = document.querySelector("#name");
  let audioLink = URL.createObjectURL(audioFile.files[0]);
  console.log(audioLink);
  song.src = audioLink;
});

const liked = [];

document.querySelector("");
