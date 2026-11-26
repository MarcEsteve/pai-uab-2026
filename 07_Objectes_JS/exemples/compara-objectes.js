// Fem servir el constructor Auto definit a auto.js.
// Creem dos objectes amb els mateixos valors a les propietats
let autoComparacio1 = new Auto("Seat","Ibiza",90,2010,5000);
let autoComparacio2 = new Auto("Seat","Ibiza",90,2010,5000);
// Els comparem
console.log(autoComparacio1==autoComparacio2);
// El resultat és false perquè són dos objectes diferents
// Creem una funció que compari totes les propietats una per una
function comparaAutos(auto1,auto2) {
  let iguals = true;
  for (let i in auto1) {
    if (auto1[i] !== auto2[i]) {
      iguals = false;
    }
  }
  return (iguals);
}

// Cridem la funció
console.log(comparaAutos(autoComparacio1,autoComparacio2));

// La funció indica que els dos objectes tenen els mateixos valors a les propietats

// Si canviem una propietat, la comparació ha de retornar false
autoComparacio2.marca = "Fiat";
console.log(comparaAutos(autoComparacio1,autoComparacio2));
