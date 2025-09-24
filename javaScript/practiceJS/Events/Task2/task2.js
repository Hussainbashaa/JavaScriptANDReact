const ul = document.getElementById("ul");
const li = document.getElementById("li");

ul.addEventListener("click", (e) => {
  if (e.target.nodeName == "LI") window.alert(e.target.textContent);
});
