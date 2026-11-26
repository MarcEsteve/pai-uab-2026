// Definimos la clase
function Auto(marca, modelo, potencia, antiguedad, precio) {
    this.marca = marca;
    this.modelo = modelo;
    this.potencia = potencia;
    this.antiguedad = antiguedad;
    this.precio = precio;
}
// Definimos dos objetos iguales
let miAuto = new Auto("Seat","Ibiza",90,2010,5000);
let miAuto2 = new Auto("Seat","Ibiza",90,2010,5000);
// Los comparamos
console.log(miAuto==miAuto2);
// Dice que no son iguales
// Creamos una función que compare todos los campos uno a uno
function comparaAutos(auto1,auto2) {
  let iguales = true;
  for (let i in auto1) {
    if (auto1.i != auto2.i) {
      iguales = false;
    }
  }
  return (iguales);
}

// Llamamos a la función
console.log(comparaAutos(miAuto,miAuto2));

// La función nos dice correctamente que los dos objetos tienen los mismos valores en su propiedades