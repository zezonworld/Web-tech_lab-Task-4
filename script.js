// 🔹 Arithmetic Functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b == 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

// 🔹 Main Function
function calculate() {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    // Arithmetic
    let addition = add(a, b);
    let subtraction = subtract(a, b);
    let multiplication = multiply(a, b);
    let division = divide(a, b);

    // Assignment
    let x = a;
    x += b;

    // Comparison / Relational
    let greater = a > b;
    let less = a < b;
    let equal = a == b;
    let strictEqual = a === b;

    // Logical
    let logicalAnd = (a > 0 && b > 0);
    let logicalOr = (a > 0 || b > 0);
    let logicalNot = !(a > b);

    // Console Output
    console.log("Addition:", addition);
    console.log("Subtraction:", subtraction);
    console.log("Multiplication:", multiplication);
    console.log("Division:", division);

    // Alert Output
    alert(
        "Addition: " + addition +
        "\nSubtraction: " + subtraction +
        "\nMultiplication: " + multiplication +
        "\nDivision: " + division
    );

    // DOM Output
    let result = `
    <b>Arithmetic:</b><br>
    Addition: ${addition} <br>
    Subtraction: ${subtraction} <br>
    Multiplication: ${multiplication} <br>
    Division: ${division} <br><br>

    <b>Assignment:</b><br>
    x += b → ${x} <br><br>

    <b>Comparison / Relational:</b><br>
    a > b → ${greater} <br>
    a < b → ${less} <br>
    a == b → ${equal} <br>
    a === b → ${strictEqual} <br><br>

    <b>Logical:</b><br>
    (a > 0 && b > 0) → ${logicalAnd} <br>
    (a > 0 || b > 0) → ${logicalOr} <br>
    !(a > b) → ${logicalNot}
    `;

    document.getElementById("output").innerHTML = result;
}