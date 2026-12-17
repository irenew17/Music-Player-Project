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
    document.querySelector("button").textContent.remove();
    document.querySelector("button").textContent.add("dark");
  } else {
    document.querySelector("body").classList.remove("light");
    document.querySelector("body").classList.add("dark");
    document.querySelector("button").textContent.remove();
    document.querySelector("button").textContent.add("light");
  }
}

document.querySelector("button").addEventListener("click", swap);

let song = document.querySelector("audio");
document.querySelector("form").addEventListener("submit", function (event) {
  //prevent default stops page reload on submit
  event.preventDefault();
  let audioFile = document.querySelector("#name");
  let audioLink = URL.createObjectURL(audioFile.files[0]);
  console.log(audioLink);
  song.src = audioLink;
});