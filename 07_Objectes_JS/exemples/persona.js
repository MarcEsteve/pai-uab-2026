function Persona(nom, dni, dn) {
  this.nom = nom;
  this.dni = dni;
  this.dataNaix = new Date(dn); // *
}

let persona1 = new Persona(
  "Cristina Casanova Esteve",
  "46535948W",
  "2002/04/08"
);
let persona2 = new Persona("Andreu Oliveres Martí", "55214587T", "2002/02/03");

console.log(persona1);
console.log(persona2);
