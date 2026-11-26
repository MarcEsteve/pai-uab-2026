// Fem servir el constructor Auto definit a auto.js.
// Definimos dos objetos iguales
let autoComparacio1 = new Auto("Seat","Ibiza",90,2010,5000);
let autoComparacio2 = new Auto("Seat","Ibiza",90,2010,5000);
// Los comparamos
console.log(autoComparacio1==autoComparacio2);
// Dice que no son iguales
// Creamos una función que compare todos los campos uno a uno
function comparaAutos(auto1,auto2) {
  let iguales = true;
  for (let i in auto1) {
    if (auto1[i] !== auto2[i]) {
      iguales = false;
    }
  }
  return (iguales);
}

// Llamamos a la función
console.log(comparaAutos(autoComparacio1,autoComparacio2));

// La función nos dice correctamente que los dos objetos tienen los mismos valores en su propiedades

// Si canviem una propietat, la comparació ha de retornar false
autoComparacio2.marca = "Fiat";
console.log(comparaAutos(autoComparacio1,autoComparacio2));
