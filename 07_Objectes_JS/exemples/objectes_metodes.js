class Gent {
  constructor(nom, dni, dn) {
    // Propietats
    this.nom = nom;
    this.dni = dni;
    this.dataNaix = new Date(dn);
  }

  // Mètodes
  edat() {
    let avui = new Date();
    let edad = avui.getFullYear() - this.dataNaix.getFullYear();
    return edad;
  }
  edatBona() {
    let avui = new Date();
    let edad = avui.getFullYear() - this.dataNaix.getFullYear();
    let difMeses = avui.getMonth() - this.dataNaix.getMonth();
    if (
      difMeses < 0 ||
      (difMeses === 0 && avui.getDate() < this.dataNaix.getDate())
    ) {
      edad--;
    }
    return edad;
  }
  escriuNom(vegades) {
    for (let i = 0; i < vegades; i++) {
      console.log(this.nom);
    }
  }
}

let gent1 = new Gent(
  "Cristina Casanova Esteve",
  "52535948W",
  "2002/04/28"
);

console.log(gent1.edat());
console.log(gent1.edatBona());
gent1.escriuNom(5);
