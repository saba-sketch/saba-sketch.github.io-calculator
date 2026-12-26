const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");

let currentNumber = "";
let previousNumber = "";
let operation = null;



function appendNumber(number) {

    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    if (currentNumber === "0" && number !== ".") {
        currentNumber = "";
    }

    currentNumber += number;

    updateDisplay();
}



function chooseOperation(selectedOperation) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    if (currentNumber !== "" && previousNumber !== "") {
        calculate();
    }

    if (currentNumber !== "") {
        previousNumber = currentNumber;
        currentNumber = "";
    }

    operation = selectedOperation;

    updateDisplay();
}


function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        operation === null
    ) {
        return;
    }

    const previous = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);

    let result;

    switch (operation) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "×":
            result = previous * current;
            break;

        case "÷":

            if (current === 0) {
                currentNumber = "Error";
                previousNumber = "";
                operation = null;

                updateDisplay();

                return;
            }

            result = previous / current;
            break;

        case "%":
            result = previous % current;
            break;

        default:
            return;
    }

    currentNumber = parseFloat(result.toFixed(10)).toString();

    previousNumber = "";

    operation = null;

    updateDisplay();
}



function clearDisplay() {

    currentNumber = "";

    previousNumber = "";

    operation = null;

    updateDisplay();
}


function deleteNumber() {

    currentNumber =
        currentNumber.slice(0, -1);

    updateDisplay();
}



function updateDisplay() {

    currentDisplay.textContent =
        currentNumber || "0";

    if (previousNumber && operation) {

        previousDisplay.textContent =
            `${previousNumber} ${operation}`;

    } else {

        previousDisplay.textContent = "";
    }
}



document.addEventListener("keydown", (event) => {

    const key = event.key;


    // Numbers

    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {

        appendNumber(key);

        return;
    }



    if (key === "+") {

        chooseOperation("+");

    } else if (key === "-") {

        chooseOperation("-");

    } else if (key === "*") {

        chooseOperation("×");

    } else if (key === "/") {

        event.preventDefault();

        chooseOperation("÷");

    } else if (key === "%") {

        chooseOperation("%");

    }



    else if (
        key === "Enter" ||
        key === "="
    ) {

        calculate();

    }


    else if (key === "Backspace") {

        deleteNumber();

    }



    else if (key === "Escape") {

        clearDisplay();

    }

});