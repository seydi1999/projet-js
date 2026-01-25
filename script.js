// recuperation du formulaire et du tableau dans le DOL
const form = document.querySelector(".saisi")
const table = document.querySelector(".table")

// ajout d'un evenement au niveau du formulaire


form.addEventListener("submit" ,function (event) {

    event.preventDefault()

const matiere = document.querySelector(".Matiere").value
const devoir = document.querySelector(".Devoir").value
const examen = document.querySelector(".Examen").value

NoteFinale = devoir * 0.4 + examen * 0.6;

let appreciation = " ";

if (NoteFinale>=16) {
    appreciation= "Exellent";
    
} else if (NoteFinale>=14) {
    appreciation="Trés Bien"
    
}else if(NoteFinale>=12) {
    appreciation= "Bien";

}else if(NoteFinale>=10) {
    appreciation= "Assez Bien";
}else {
    appreciation="Faible";
}


// ajout des elements au niveau du tableau 

const nouveauLigne = document.createElement("tr");
nouveauLigne.innerHTML = `
<td>${matiere}<td/>
<td>${devoir}<td/>
<td>${examen}<td/>
<td>${NoteFinale}<td/>
<td>${appreciation}<td/



`;


table.appendChild(nouveauLigne)
form.reset ()



});



