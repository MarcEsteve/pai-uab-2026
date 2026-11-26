// Selecciona tots els elements amb l'atribut name igual a 'username'
let usernameInputs = document.getElementsByName("username");
usernameInputs.forEach((input) => {
  input.style.border = "2px solid blue";
});
