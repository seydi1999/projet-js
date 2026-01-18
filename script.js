function somme(a, b) {
    return a + b;
} 

// Exemple
console.log(somme(3, 5)); // 8


function produit(a, b) {
  return a * b;
}

// Exemple
console.log(produit(4, 6)); // 24


function verifierAge(age) {
    if (age >= 18) {
      console.log("Majeur");
      } else {
        console.log("Mineur");
    }
}
// Exemple
verifierAge(20); // Majeur
verifierAge(15); // Mineur


function verifierNombre(nombre) {
    if (nombre > 0) {
        console.log("Positif");
    } else if (nombre < 0) {
      console.log("Negatif");
    } else {
      console.log("Zéro");
    }
}
// Exemples
verifierNombre(5); // Positif
verifierNombre(-3); // Negatif
verifierNombre(0); // Zéro


function jourSemaine(numero) {
  switch (numero) {
    case 1:
        console.log("Lundi");
        break;
    case 2:
        console.log("Mardi");
        break;
    case 3:
        console.log("Mercredi");
        break;
    case 4:
        console.log("Jeudi");
        break;
    case 5:
        console.log("Vendredi");
        break;
    case 6:
        console.log("Samedi");
        break;
    case 7:
        console.log("Dimanche");
        break;
    default:
      console.log("Numéro invalide");
  }
}
// Exemple
jourSemaine(3); // Mercredi
 

function appreciation(note) {
    switch (note) {
      case "A": return "Exellent";
      case "B": return "Bien";
      case "C": return "Passable";
      case "D": return "Insuffisant";
      default: return "Note invalide";
    }
}
// Exemple
console.log(appreciation("B")); // Bien


for (let i = 0; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


for (let i = 1; i <= 5; i++) {
    console.log(i);
}


let i = 5;
while (i >= 1) {
  console.log(i);
  i--;
}
console.log("Décollage!");


let k = 1;
while (k <= 3) {
   console.log(k);
   i++;
}