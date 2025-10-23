const prompt = require("prompt-sync")();
let livres = [] ;
let abonnes = [] ;
let emprunts = [] ;
    function Introduirelivre() {
    let id_livre=prompt("enter id de livre : ");
    let titre=prompt("enter le titre de livre : ");
    let Auteur=prompt("enter l auteur de livre : ");
    let Annee=parseInt(prompt("enter l annee de publication de livre : "));
    let disponible = true;

let livre = {id_livre, Titre, Auteur ,Annee , disponible };
livres.push(livre);
console.log("livre ajoute avec succes ! ");
}
// Introduirelivre();


2////////// Ajouter plusieurs livers//////////
//////////                        ///////////

function AjouterPlusieurslivers() {
    let n =parseInt(prompt("combien de livers voules-vous ajouter? "));
    for (let i=0; i<n; i++){
        console.log(`livre ${i+1}:`);
        Introduirelivre();          //////// APPELE DE FONCTION POUR CHAQUE LIVRE     
    }
}
// AjouterPlusieurslivers();


3//////////Afficher tous les livres//////////
function AfficherLivres() {
    if (livres.length === 0) {
        console.log("Aucun livre dans la biblio. ");
        return ;
    }
    livres.forEach((livre , index)=> {
        console.log(`${index +1}. ${livre.Titre} - ${livre.Auteur} - ${index.Annee} - ${livre.disponible ? 
            "disponible" : "Non disponible"}`);
    });
}
// AfficherLivres();


4/////////////// TRIER UN LIVRE PAR TITRE///////////////////////
//////////////////                         //////////////////////

// function trierLivresParTitre(){
//     let copies = [...livres];
//     copies.sort((a ,b)=> a.Titre.localeCompare(b.Titre));
//     console.log("livres tries par titre(ascedant) :");
//     copies.forEach(1 => console.log(`${1.titre} - ${1.Auteur} (${1.Annee}) - ${1.disponible ? "disponible" : "Non disponible"}`));
}


//////////Trier par ANNEE/////////////////////////
// function TrierParAnnee(){
//     let copies = [...livers];
//     copies.sort((a,b)=> a.annee - b.annee);
//     console.log("livres trie par annee de puplication : ");
//     copies.forEach(1 => console.log(`${1.Titre}`))

// }


//////////////////////////LES LIVRES DISPONIBLES///////////////
function Afficherleslivresdisponibles(){
    let disponible = livres.filter(1 =>1.disponible);
    if (disponible.length ===0){
        console.log("Aucun livre disponible .");
        return;
    }
    console.log("livres disponibles : ");disponible.forEach(1=< console.log(`${1.titre}`))
}
