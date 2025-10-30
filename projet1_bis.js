const prompt = require('prompt-sync')()

let entriesPlay = prompt("Bienvenue dans notre jeu textuel !")
let responseTrue = "bravo, tu peux continuer l'aventure !!"
let responseFalse = "Mauvaise réponse"
let score = 0

function questionOne(a) {
    entriesPlay = prompt("Aide nous à sortir de la pyramide, indique nous les directions à prendre")
    let choiceOne = parseFloat(prompt("Dois-je aller à gauche (1),à droite(2)"))
    a = 1

    while (choiceOne != 1 && choiceOne != 2) {
        choiceOne = parseFloat(prompt(" Tu t'es trompé, tu dois taper (1) pour aller à gauche et (2) pour aller à droite"))
    }

    if (choiceOne != a) {
        responseFalse = "Pas sur que ça soit le meilleur choix :), tu viens de te jeter dans la gueule du monstre :( ) "
        console.log(responseFalse);
        choiceOne = parseFloat(prompt("Il faut sortir du ventre du monstre, prends l'échelle, tape (3) "))

        while (choiceOne != 3) {
            choiceOne = parseFloat(prompt("tu tes trompé, Il faut sortir du ventre du monstre, prends l'échelle, tape (3) "))
        }

        choiceOne = parseFloat(prompt("maintenant tourne à gauche,tape(4) "))
        while (choiceOne != 4) {
            choiceOne = parseFloat(prompt("Il faut tourné à gauche tape (4)"));
        }

        score - 1
    }
    if (choiceOne === a) {
        score++
    }
    return console.log(responseTrue);
}
questionOne();


function questionTwo(c, d) {
    entriesPlay = prompt(" on a réussi à passer la première étape, tu as choisi de tourner à gauche !!, mainteant indique nous quoi faire")
    let choiceTwo = parseFloat(prompt(" On y est presque, maintenant fais toi ton choix entre : prendre la pelle(1) ou prendre la torche (2)"))
    d = 2
    c = 1

    while (choiceTwo != d && choiceTwo != c) {
        choiceTwo = parseFloat(prompt("Tu n'as pas selectionné une des propositions, il faut selectionné (1) pour l'échelle ou (2) pour la torche"))
    }
    if(choiceTwo != d) {
        responseFalse = "Pas sur que ça soit le meilleur choix :), tu viens de tomber dans un trou :("
        console.log(responseFalse);
        choiceTwo = parseFloat(prompt("Récupère l'échelle pour remonter en tapant (5)"))

        while (choiceTwo != 5) {
            choiceTwo = parseFloat(prompt("tu tes trompé, Il faut prendre l'échelle pour sortir du trou en tapant (5) "))
        }

        choiceTwo = parseFloat(prompt("maintenant recupère la torche et avance,tape(6) "))
        while (choiceTwo != 6) {
            choiceTwo = parseFloat(prompt("Il faut récupèrer la torche (6) "))
        }
        score-1
    }
    if (choiceTwo === d) {
        score++
        responseTrue = "C'est une bonne réponse!!!, tu as choisie de prendre la torche, prends les escaliers pour descendre à l'étage inferieur et sortir"

    }
    return console.log(responseTrue);


}
questionTwo(questionOne);
console.log("C'est la fin de la partie :), ton score est de" + " " + score + " " + "bonne réponse");
