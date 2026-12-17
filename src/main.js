const gameContainer = document.querySelector('.gameboard__container');
const keyboardsBlocks = document.querySelector(".keyboards__block");
const gameboardRows = document.querySelectorAll('.gameboard__row');

const secretWord = "ПОЛКА";
let isGameOver = false;
let currentRowIndex = 0;
let currentGuess = '';

export function addLetter(char) {
    if(isGameOver === true || currentGuess.length >= 5) return;
    const currentRow = gameboardRows[currentRowIndex]; // nodeList строк
    const cell = currentRow.children[currentGuess.length]; //
    cell.textContent = char;
    currentGuess += char;
}

export function deleteLetter() {
    if(isGameOver || currentGuess.length === 0) return;
    const currentRow = gameboardRows[currentRowIndex];
    const cell = currentRow.children[currentGuess.length - 1];
    cell.textContent = "";
    currentGuess = currentGuess.slice(0, -1);
}

export function checkWordle(secret, guess) {
    const counts = {};
    const result = ['_', '_', '_', '_', '_'];

    for(let i = 0; i < secret.length; i++) {
        const iter1 = secret[i];
        const iter2 = guess[i];

        if(iter1 === iter2) {
            result[i] = 'G'
        } else {
            if(counts[iter1]) {
                counts[iter1] += 1;
            } else {
                counts[iter1] = 1;
            }
        }
    }

    for(let i = 0; i < result.length; i++) {
        const iter1 = result[i];
        const charGamer = guess[i];
        if(iter1 !== "G" && counts[charGamer] > 0) {
            result[i] = "Y";
            counts[charGamer] -= 1;
        }
    }
    console.log(result);
    return result;
}

//checkWordle("ПОЛКА", "ПАЛКА")

export function createGameBoard(rowCount, columnCount, appendElement) {
    for(let i = 0; i < rowCount; i++) {
        const divRow = document.createElement('div');
        divRow.classList.add("gameboard__row");
        appendElement.appendChild(divRow)
        for(let j = 0; j < columnCount; j++) {
            const divColumn = document.createElement('div');
            divColumn.classList.add("gameboard__item");
            divRow.appendChild(divColumn);
        }
    }
}

export function createKeyboard(appendElement) {
    const CHARS = ['ЙЦУКЕНГШЩЗХЪ', 'ФЫВАПРОЛДЖЭ', 'ЯЧСМИТЬБЮ'];
    for(let i = 0; i < CHARS.length; i++) {
       const strs = CHARS[i];
       const keyboardBlock = document.createElement("div");
       appendElement.appendChild(keyboardBlock);
       for(let chars = 0; chars < strs.length; chars++) {
            const char = strs[chars];
            const buttonKey = document.createElement("button");
            buttonKey.classList.add('btnKey');
            buttonKey.textContent = char;
            keyboardBlock.appendChild(buttonKey);
        }
    }
}

export function submitGuess() {
    if(isGameOver || currentGuess.length < 5) return;
    const statuses = checkWordle(secretWord, currentGuess);
    const currentRow = gameboardRows[currentRowIndex];
    for(let i = 0; i < 5; i++) {
        const cell = currentRow.children[i];
        const statusCell = statuses[i];
    }
    if(currentGuess === secretWord) {
        isGameOver = true;
        return "Win";
        } else {
            if(currentRowIndex === 5) {
                isGameOver = true;
                console.log(`Lose, secret word has ${secretWord}`);
            } else {
                currentRowIndex += 1;
                currentGuess = "";
        }
    }
}

createGameBoard(6, 5, gameContainer);
createKeyboard(keyboardsBlocks); 
