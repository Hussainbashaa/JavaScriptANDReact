let form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = form.username.value;
  const password = form.password.value;

  console.log(username);
  console.log(password);
});
