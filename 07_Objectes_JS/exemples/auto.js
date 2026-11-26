// Definimos la clase
function Auto(marca, modelo, potencia, antiguedad, precio) {
  this.marca = marca;
  this.modelo = modelo;
  this.potencia = potencia;
  this.antiguedad = antiguedad;
  this.precio = precio;
}
// Definimos dos objetos iguales
let miAuto = new Auto("Seat", "Ibiza", 90, 2010, 5000);
let miAuto2 = new Auto("Seat", "Ibiza", 90, 2010, 5000);

console.log(miAuto);

miAuto.marca = "Fiat"; // canviem el contingut de la propietat

console.log(miAuto);
