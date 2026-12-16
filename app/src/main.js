import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

document.querySelector("body").classList.add("dark");

function swap() {
  if (document.querySelector("body").classList.contains("dark")) {
    document.querySelector("body").classList.remove("dark");
    document.querySelector("body").classList.add("light");
    console.log(document.querySelector("body").classList.contains("light"));
    document.querySelector("button").textContent.remove();
    document.querySelector("button").textContent.add("dark");
  } else {
    document.querySelector("body").classList.remove("light");
    document.querySelector("body").classList.add("dark");
    console.log(document.querySelector("body").classList.contains("dark"));
    document.querySelector("button").textContent.remove();
    document.querySelector("button").textContent.add("light");
  }
}

document.querySelector("button").addEventListener("click", swap);
