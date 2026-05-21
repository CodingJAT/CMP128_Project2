window.alert("A Simple Calculator!");
console.log("Welcome to this calculator!");

function tapInput(value) {

    document.getElementById("Output").value += value;

}

function clearScreen() {

    document.getElementById("Output").value = "";

}

function calculate() {

    let expression =
    document.getElementById("Output").value;

    let result = eval(expression);

    document.getElementById("Output").value = result;

    console.log(result);

}