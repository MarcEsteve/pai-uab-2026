// Definim el constructor
function Auto(marca, model, potencia, antiguitat, preu) {
  this.marca = marca;
  this.model = model;
  this.potencia = potencia;
  this.antiguitat = antiguitat;
  this.preu = preu;
}
// Creem dos objectes amb els mateixos valors a les propietats
let meuAuto = new Auto("Seat", "Ibiza", 90, 2010, 5000);
let meuAuto2 = new Auto("Seat", "Ibiza", 90, 2010, 5000);

console.log(meuAuto);

meuAuto.marca = "Fiat"; // canviem el contingut de la propietat

console.log(meuAuto);
