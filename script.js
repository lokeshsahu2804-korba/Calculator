let display = document.getElementById("display");
let expression = "";

function append(value) {
    if (display.innerText === "0") {
        expression = value;
    } else {
        expression += value;
    }
    display.innerText = expression;
}

function clearAll() {
    expression = "";
    display.innerText = "0";
}

function deleteOne() {
    expression = expression.slice(0, -1);
    if (expression === "") {
        display.innerText = "0";
    } else {
        display.innerText = expression;
    }
}

function calculate() {
    try {
        expression = eval(expression).toString();
        display.innerText = expression;
    } catch {
        display.innerText = "Error";
        expression = "";
    }
}
