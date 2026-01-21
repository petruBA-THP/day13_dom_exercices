console.log("script_modif_DOM.js")

function changeTtiles(){
    console.log("1. modif titles ...")
    document.getElementsByTagName("title")[0].textContent = "Ce que j'ai appris à THP"
    document.getElementsByTagName("p")[1].textContent = "THP est une formation qui, en 3 mois, à plein temps, vous apportera des connaissances actionnables pour vous permettre de voir plus loin. Chez nous, pas de professeurs, pas de locaux, mais un groupe de travail en présentiel. Après 11 semaines, les principaux langages et outils du web n'auront plus de secret pour vous !"
}

function changeCallToActions(){
    console.log("2. changeCallToActions ...")
    document.querySelectorAll("a.btn")[0].text =  "OK je veux tester !" 
    document.querySelectorAll("a.btn")[0].href =  "https://www.thehackingproject.org"
    document.querySelectorAll("a.btn")[1].text =  "Non Merci" 
    document.querySelectorAll("a.btn")[1].href =  "https://pole-emploi.fr"
}

function changeLogoName(){
    console.log("3. changeLogoName ...")
    document.querySelector("strong").textContent = "The THP Experience" ;
    document.querySelector("strong").style = "font-size: 2em";
}

function  populateImages(){
console.log("4. populateImages ...")
for( let i = 0; i < 
document.getElementsByTagName("img").length; i++ ){ document.getElementsByTagName("img")[i].src = imagesArray[i] } 
}

function deleteLastCards(){
    console.log("5. deleteLastCards ...")
    for( let i = 1; i < 4; i++ ){ document.getElementsByClassName("col-md-4")[document.getElementsByClassName("col-md-4").length - 1 ].outerHTML="" }
}

function changeCardsText(){
    console.log("6. changeCardsText ...")
    document.getElementsByClassName("card-text")[0].textContent = 'Carte HTML : "L’HyperText Markup Language, généralement abrégé HTML, est le langage de balisage conçu pour représenter les pages web"'
'Carte HTML : "L’HyperText Markup Language, généralement abrégé HTML, est le langage de balisage conçu pour représenter les pages web"' 
    document.getElementsByClassName("card-text")[1].textContent = 'Carte CSS : "Les feuilles de style en cascade, généralement appelées CSS de l\'anglais Cascading Style Sheets, forment un langage informatique qui décrit la présentation des documents HTML et XML"'
    document.getElementsByClassName("card-text")[2].textContent = 'Carte JS : "JavaScript est un langage de programmation de scripts principalement employé dans les pages web interactives mais aussi pour les serveurs. C\'est un langage orienté objet à prototype."'
}

function changeViewButtons(){
    console.log("7. changeViewButtons ...")
    let btns = document.querySelectorAll(".btn.btn-sm.btn-outline-secondary")
    for (let i=0; i < btns.length; i += 2) { if (btns[i].textContent === "View" ){ btns[i].className = "btn btn-sm btn-success" }} 
}


function divrow(){
    console.log('8. add div class="row" ...')
    /* 
    Rajoute une <div> portant la classe row juste après celle qui contient déjà les cards actuelle.
    Déplace la 3ème card (JS) de la première <div class="row"> vers la deuxième que tu viens de créer.
*/
    document.querySelectorAll(".row")[1].outerHTML = document.querySelectorAll(".row")[1].outerHTML + '<div class="row"></div>'
    let mv = document.querySelectorAll(".col-md-4")[2].outerHTML
    document.querySelectorAll(".col-md-4")[2].outerHTML = ""
    document.querySelectorAll(".row")[2].innerHTML = mv
}



let imagesArray = ["https://img.icons8.com/color/480/000000/html-5.png", "https://img.icons8.com/color/480/000000/css3.png", "https://img.icons8.com/color/480/000000/javascript.png", "https://img.icons8.com/color/480/000000/ruby-programming-language.png", "https://img.icons8.com/color/480/000000/bootstrap.png", "https://img.icons8.com/color/480/000000/github.png", "https://i.imgur.com/bJE9Pka.png", "https://avatars2.githubusercontent.com/u/25484553?s=200&v=4", "https://img.icons8.com/color/480/000000/heroku.png"];


changeTtiles()
changeCallToActions()
changeLogoName()
populateImages()
deleteLastCards()
changeCardsText()
changeViewButtons()
divrow()