console.log("Day13: start with exo_parcours_DOM.html")

function ans( text ){
  alert( text )
}

function ask( text ){
  return prompt( text )
}

function cons( text ){
console.log( text )
}

let q1="Question 1 : Combien y a-t-il d'éléments <p> présents dans la page HTML ? Imprime-le résultat dans la console : "
let ans1 = "\n> " + document.getElementsByTagName("p").length
//ans( q1 + ans1 )
cons( q1 + ans1 )

let q2 = "Question 2 : Quel est le contenu texte de l'élément portant l'id coucou ? Imprime-le dans la console : "
let ans2 = "\n> " + document.getElementById("coucou").innerHTML
//ans( q2 + ans2 )
cons( q2+ ans2 )

let q3="Question 3 : Quelle est l'URL vers laquelle pointe le 3ème élément <a> de la page HTML ? Imprime-la dans la console :"
let ans3 = "\n> " + document.getElementsByTagName("a")[2].href
//ans( q3 + ans3 )
cons( q3+ ans3 )

let q4="Question 4 : Combien d'éléments portent la classe compte-moi ? Imprime le résultat dans la console."
let ans4="\n> " + document.getElementsByClassName("compte-moi").length 
//ans( q4 + ans4 )
cons( q4+ ans4 )

let q5 = "Question 5 : Combien d'éléments <li> portent la classe compte-moi ? Imprime le résultat dans la console."
let ans5="\n> " + document.querySelectorAll("li.compte-moi").length
//ans( q5 + ans5 )
cons( q5+ ans5 )

let q6="Question 6 : Combien d'éléments <li> et situés dans une liste ordonnée portent la classe compte-moi ? Imprime le résultat dans la console."
let ul = 0
let ulNb = 0
for(let i=0; i < document.querySelectorAll("li.compte-moi").length; i++){if(document.querySelectorAll("li.compte-moi")[i].parentElement.matches("ol")) {ulNb += 1}} 
let ans6="\n> " + ulNb
//ans( q6 + ans6 )
cons( q6+ ans6 )

let q7="Question 7 : Petit jeu de piste à résoudre si possible sans regarder le fichier HTML…"
let ans7="\n> " + document.getElementsByTagName("div")[0].querySelectorAll("ul")[1].textContent
//ans( q7 + ans7 )
cons( q7 + ans7 )
