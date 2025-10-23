function AjouterPlusieurslivers(){
    let n =parseInt(prompt("combein de livre vous-avez ajoute "));
    for(let i=0 ; i<0 ; i++){
        console.log(`livres ${n+1}:`);
        introduireunlivre()
    }
    
}

function AfficherLivres(){
    if(Livres.length=== 0){
        console.log("acune livre dans la biblio . ");
        return;
    }
    Livres.forEach ((livre , index) => {   
        console.log(`${index+1}. £{live.titre} - {livre.auteur} - {livre.annee} - {livre.disponible ? "disponible" : "Non disponible "}` );

    } )

    }

























