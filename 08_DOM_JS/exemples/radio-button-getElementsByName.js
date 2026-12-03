function mostrarGenero() {
  const generos = document.getElementsByName("genero");
  for (let i = 0; i < generos.length; i++) {
    if (generos[i].checked) {
      document.getElementById("resultado1").textContent = `Has seleccionado: ${generos[i].value}`;
    }
  }
}