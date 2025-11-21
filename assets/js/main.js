let endMessage = document.querySelector(".endMessage")
let gridDisplay = document.querySelector("#grid")
let messageContainer = document.querySelector("#messageContainer")

// CREATION DE LA GRILLE

let grid = [        //---> GRID DEVIENT UN TABLEAU POUR CREER LA GRILLE DE JEU
    ["", "", ""],   //--->UN TABLEAU DANS UN TABLEAU QUI AFFICHE DES ELEMENT VIDE QUE LE JOUEUR VIENDRAS COMPLETER
    ["", "", ""],
    ["", "", ""],
]

let currentPlayer = "O"     //--->ETABLIS LE JOUEUR ACTUEL A "O"

endMessage.style.display = "none"


// FONCTION QUI PLACE LES ELEMENT SUR LA GRILLE ET ETABLIE SI GAGNE/EGALITE
function move(row, col) {           //---> ETABLI LES LIGNES ET COLONNES DU TABLEAU/GRILLE 
    if (grid[row][col] === "") {        //--->SIL LES EMPLACEMENT SONT VIDE ALORS :
        grid[row][col] = currentPlayer;     //--->L'EMPLACEEMNT DEVIENT LE SYMBOLE DU JOUEUR ACTUEL (O OU X)



        displayGrid();                      //--->FONCTION QUI CREER ET AFFICHE LA GRILLE

        if (checkWin(currentPlayer)) {          //--->CONDITION SI VICTOIRE
            console.log("le joueur" + "" + currentPlayer + "" + " à gagné!");
            winner()


            return
        }

        if (draw()) {                            //--->CONDITION SI EGALITE 
            console.log("match nul");

            return;

        }

        if (currentPlayer === "O") {        //--->CHANGEMENT DE SYMBOLE A CHAQUE TOUR
            currentPlayer = "X"
           
        } else {
            currentPlayer = "O"
        }




    } 
}


//AFFICHAGE DE LA GRILLE DE JEU

function displayGrid() {

    gridContainer = document.querySelector("#grid")     //--->RECUPERE LA DIV HTML #GRID
    gridContainer.innerHTML = "";                   //---> LUI ATTRIBUE UN EMPLACEMENT VIDE

    for (let row = 0; row < 3; row++) {         //--->BOUCLE IMBRIQUER POUR LES LIGNES ET COLONNES AFIN D'ETABLIR "CELL"
        for (let col = 0; col < 3; col++) {
            const cell = document.createElement("div")
            cell.classList.add("cell")          //--->DONNE A "CELL" LA CLASSE .CELL

            if (grid[row][col] === "O") {     //---> CONDITION POUR VERIFIER QUE LE JOUEUR ACTUL EST "O"
                cell.classList.add("oPlayer"); //--->LUI CREER UNE CLASSE POUR UTILISATION CSS
            } else if (grid[row][col] === "X") {    //---> CONDITION POUR VERIFIER QUE LE JOUEUR ACTUL EST "X"
                cell.classList.add("xPlayer");  //--->LUI CREER UNE CLASSE POUR UTILISATION CSS
            }


            cell.textContent = grid[row][col];  //--->ATTRIBUE A CELL TOUT LES EMPLACEMENT DE JEU DE GRID

            cell.addEventListener("click", function () {    //--->ECOUTEUR DU CLICK POUR APPELER LA FONCTION MOVE AVEC LA LIGNE ET COLONNE
                move(row, col)                //--->COMME PARAMETRES
                console.log(currentPlayer);
                
            })

            gridContainer.appendChild(cell)             //--->LES CELLULES (DIV) CREER SONT AFFICHER DANS L'EMPLACEMENT VIDE DE GRIDCONTAINER

        }
    }
}


// FONCTION POUR JOUER VS ORDINATEUR

function cptGame(row, col) {          //--->FONCTION QUI PREND EN PARAMETRE LES LIGNES ET COLONNES
    if (grid[row][col] === "") {        //--->SIL LES EMPLACEMENT SONT VIDE ALORS :
        grid[row][col] = currentPlayer;     //--->L'EMPLACEEMNT DEVIENT LE SYMBOLE DU JOUEUR ACTUEL (O OU X)


        displayGrid();                      //--->FONCTION QUI CREER ET AFFICHE LA GRILLE

        if (checkWin(currentPlayer)) {          //--->CONDITION SI VICTOIRE
            console.log("le joueur" + "" + currentPlayer + "" + " à gagné!");
            winner()
            return
        }

        if (draw()) {                            //--->CONDITION SI EGALITE 
            console.log("match nul");
            return;

        }
        if (currentPlayer === "O") {        //--->CHANGEMENT DE SYMBOLE A CHAQUE TOUR
            currentPlayer = "X"

        } else {
            currentPlayer = "O"
        }
        if (currentPlayer === "X") {    //--->VERIFIE QUE LE JOUEUR ACTUEL EST BIEN "X" , SI C'EST LE CAS, APPEL LES DEUX FCTS SUIVANTES
            cptChoice()             //--->APPEL LA FONCTION QUI CHOISIE UNE CASE ALEATOIRE
            displayGridCpt()        //--->APPEL DE NOUVEAU L'AFFICHAGE DE LA FONCTION IA (SINON IL NE JOUE QU'UNE SEULE FOIS !!!)

        }
    }
}

function displayGridCpt() {

    gridContainer = document.querySelector("#grid")     //--->RECUPERE LA DIV HTML #GRID
    gridContainer.innerHTML = "";                   //---> LUI ATTRIBUE UN EMPLACEMENT VIDE

    for (let row = 0; row < 3; row++) {         //--->BOUCLE IMBRIQUER POUR LES LIGNES ET COLONNES AFIN D'ETABLIR "CELL"
        for (let col = 0; col < 3; col++) {
            const cell = document.createElement("div")
            cell.classList.add("cell")          //--->DONNE A "CELL" LA CLASSE .CELL

            if (grid[row][col] === "O") {     //---> CONDITION POUR VERIFIER QUE LE JOUEUR ACTUL EST "O"
                cell.classList.add("oPlayer"); //--->LUI CREER UNE CLASSE POUR UTILISATION CSS
            } else if (grid[row][col] === "X") {    //---> CONDITION POUR VERIFIER QUE LE JOUEUR ACTUL EST "X"
                cell.classList.add("xPlayer");  //--->LUI CREER UNE CLASSE POUR UTILISATION CSS
            }

            cell.textContent = grid[row][col];  //--->ATTRIBUE A CELL TOUT LES EMPLACEMENT DE JEU DE GRID

            cell.addEventListener("click", function () {    //--->ECOUTEUR DU CLICK POUR APPELER LA FONCTION MOVE AVEC LA LIGNE ET COLONNE
                cptGame(row, col)                          //--->COMME PARAMETRES

            })

            gridContainer.appendChild(cell)             //--->LES CELLULES (DIV) CREER SONT AFFICHER DANS L'EMPLACEMENT VIDE DE GRIDCONTAINER

        }
    }
}

// FONCTION POUR VERIFIER SI LIGNE GAGNANTE

function checkWin(player) {
    for (let row = 0; row < 3; row++) {     //--->BOUCLE QUI VERIFIE LES COLONNES EN PARTANT DE CHAQUE LIGNES
        if (grid[row][0] === player && grid[row][1] === player && grid[row][2] === player) {    //--->CHAQUE COLONNE EST VERIFIER PAR RAPPORT A LA BOUCLE 
            return true
        }
    }
    for (let col = 0; col < 3; col++) {  //--->BOUCLE QUI VERIFIE LES LIGNES EN PARTANT DE CHAQUE COLONNNES
        if (grid[0][col] === player && grid[1][col] === player && grid[2][col] === player) {    //--->CHAQUE LIGNE EST VERIFIER PAR RAPPORT AUX COLONNES DE LA BOUCLE 
            return true
        }
    }
    if (grid[0][0] === player && grid[1][1] === player && grid[2][2] === player) {  //--->CONDITION POUR VERIFIER SI LA DIAGONAL HAUT/GAUCHE A BAS/DROITE EST GAGNANTE
        return true
    }
    if (grid[0][2] === player && grid[1][1] === player && grid[2][0] === player) { //--->CONDITION POUR VERIFIER SI LA DIAGONAL HAUT/DROITE A BAS/GAUCHE EST GAGNANTE
        return true
    }
    return false        //--->RENVOIE FALSE SI AUCUNE LIGNE N'EST COMPLETE ET CONTINUE LA PARTIE
}

//FONCTION POUR UNE EGALITE
function draw() {
    for (let row = 0; row < 3; row++) {     //--->VERIFIE LES LIGNES
        for (let col = 0; col < 3; col++) { //--->VERIFIE LES COLONNES
            if (grid[row][col] === "") {    //--->SI EMPLACEMENT VIDE ALORS RENVOIE FALSE
                return false
            }
        }
    }
    drawMess()
    return true     //--->SI TOUTES LES CASES SONT VERIFIER PAR LES BOUCLES ET QU'ELLE NE SONT PAS VIDE ALORS ENVOIE L'EGALITE COMME RESULTAT
}


//FONCTION POUR VIDER LA GRILLE DE JEU

function resetGame() {
    grid = [
        ["", "", ""],           //--->ETABLIE DE NOUVEAU UN TABLEAU VIDE QUI SERA LA GRILLE DE JEU
        ["", "", ""],
        ["", "", ""],
    ]
    currentPlayer = "O"     //--->ETABLIE LE JOUEUR DE DEPART
    displayGrid()           //--->RAPPEL LA FONCTION QUI AFFICHE LA GRILLE DE JEU AVEC LES FONCTION DE PLACEMENT DE SYMBOLE,
    //---> LA VERIFICATON DU GAGNANT OU D'EGALITE
    endMessage.style.display = "none"
}


// FONCTION POUR CREER LE MESSAGE SI IL Y'A VAINQUEUR
function winner() {
    const messageContainer = document.querySelector("#messageContainer");
    const message = document.querySelector("#message");
    message.textContent = "le joueur " + currentPlayer + " à gagné!"
    endMessage.style.display = "flex";

}
// FONCTION POUR CREER LE MESSAGE SI IL Y'A EGALITE
function drawMess() {
    const messageContainer = document.querySelector("#messageContainer");
    const message = document.querySelector("#message");
    message.textContent = "MATCH NUL"
    endMessage.style.display = "flex";

}


// FONCTION POUR DONNER A L'ORDINATEUR LA POSSIBILITEE DE VOIR SI UNE CASE EST VIDE ET JOUER

function cptChoice() {
    let emptyCell = []    //---> DECLARE EMPTYCELL UN TABLEAU VIDE
                            //--->VA STOCKER TOUTE LES CASE VIDE, CHAQUE CASE VIDE SERA UN TABLEAU AVEC LES INDICE DE ROW ET COL

    for (let row = 0; row < 3; row++) {      //---> BOUCLE IMBRIQUER POUR CHECKER LES CASE DE LA GRILLE DE JEU
        for (let col = 0; col < 3; col++) {
            if (grid[row][col] === "") {       //--->CONDITION POUR TROUVER UNE CASE VIDE
                emptyCell.push([row, col])   //--->SI CASE VIDE DETECTER PAR LES BOUCLE IMBRIQUER, LES INDICES ROW ET COL
                                             //--->SERONT ENREGISTRER DANS EMPTYCELL
            }
        }
    }
    if (emptyCell.length > 0) {     //--->SI EMPTYCELL.LENGTH EST SUPERIEUR A 0, ALORS IL Y'A DES CASES VIDE A UTILISER
        const randomMove = emptyCell[Math.floor(Math.random() * emptyCell.length)] //--->GENERE UN NOMBRE FLOTTANT ENTRE 0 ET LA LONGUEUR DE EMPTYCELL
        move(randomMove[0], randomMove[1])  //--->APPEL LA FONCTION MOVE AVEC POUR VALEUR LES DEUX NOMBRE ALEATOIRE GENER PAR RANDOMMOVE
    }
}





