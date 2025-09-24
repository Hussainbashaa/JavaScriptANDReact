let body = document.querySelector(".body");
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "Lightmode";
  } else {
    btn.textContent = "DarkMode";
  }
});
