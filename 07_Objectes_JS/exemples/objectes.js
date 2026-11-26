// Objecte simple Persona
let persona = {
  nom: "Cristina Casanova Esteve",
  dni: "52535948W",
  dataNaix: new Date("2002/04/28"),
};

let moto = {
  marca: "Honda",
  model:"CB600F",
  anyMatriculacio:2000,
  cilindrada: 600,
  potencia:{
    cv: 100,
    kw: 75
  }
};

console.log(persona);
console.log(moto);

console.log(
  "Nom: " +
    persona.nom +
    ", DNI: " +
    persona.dni +
    ", Data de Naixement: " +
    persona.dataNaix.toDateString()
);

console.log(
  "Marca: " +
    moto.marca +
    ", Model: " +
    moto.model +
    ", Any de Matriculació: " +
    moto.anyMatriculacio +
    ", Cilindrada: " +
    moto.cilindrada +
    ", Potència: " +
    moto.potencia.cv +
    " CV / " +
    moto.potencia.kw +
    " kW"
);

moto.cilindrada = 650;

// Constructor d'objectes Persona

function Persona(nom, dni, dn) {
  this.nom = nom;
  this.dni = dni;
  this.dataNaix = new Date(dn);
}

//Instaciar un objecte Persona

let persona1 = new Persona(
  "Cristina Casanova Esteve",
  "52535948W",
  "2002/04/28"
);

let persona2 = new Persona("Andreu Oliveres Martí", "55214587T", "2002/02/03");

console.log(persona1);
console.log(persona2);

console.log(
  "Nom: " +
    persona1.nom +
    ", DNI: " +
    persona1.dni +
    ", Data de Naixement: " +
    persona1.dataNaix.toDateString()
);
console.log(
  "Nom: " +
    persona2.nom +
    ", DNI: " +
    persona2.dni +
    ", Data de Naixement: " +
    persona2.dataNaix.toDateString()
);


// Crearem un constructor d'objectes Cotxe
function Cotxe(marca, model, any) {
  this.marca = marca;
  this.model = model;
  this.any = any;
}
let cotxe1 = new Cotxe("Toyota", "Corolla", 2020);
let cotxe2 = new Cotxe("Honda", "Civic", 2019);
let cotxe3 = new Cotxe("Ford", "Focus", 2021);

console.log(
  "Marca: " +
    cotxe1.marca +
    ", Model: " +
    cotxe1.model +
    ", Any: " +
    cotxe1.any
);
