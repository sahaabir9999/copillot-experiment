function getInput() {
    return document.getElementById("userInput").value;
}

function displayResult(result) {
    document.getElementById("output").textContent = "Result: " + result;
}

function useParseInt() {
    let value = getInput();
    let result = parseInt(value);
    displayResult(result);
}

function useParseFloat() {
    let value = getInput();
    let result = parseFloat(value);
    displayResult(result);
}

function useIsNaN() {
    let value = getInput();
    let result = isNaN(value);
    displayResult(result);
}

function useIsFinite() {
    let value = getInput();
    let result = isFinite(value);
    displayResult(result);
}

function useEncodeURI() {
    let value = getInput();
    let result = encodeURI(value);
    displayResult(result);
}

function useDecodeURI() {
    let value = getInput();
    let result = decodeURI(value);
    displayResult(result);
}

function getRandomNumber() {
    let result = Math.floor(Math.random() * 101);
    displayResult(result);
}
