// Task 1
function task_1() {
    var quantity = Number(prompt("Enter Quantity"));
    document.querySelector(".qty").innerHTML =
        "Quantity: " + quantity;

    var percentage = Number(prompt("Enter Percentage"));
    var result = quantity * (percentage / 100);
    document.querySelector(".taskOutput").innerHTML =
        `${percentage}% Of Quantity, ${quantity}, Is ${result}`;
}

// Task 2
function task_2() {
    var grade = Number(prompt("Enter Grade between 1 & 100"));
    var letterIf = "";
    if (grade >= 91) {
        letterIf = "A";
    }
    else if (grade >= 81) {
        letterIf = "B";
    }
    else if (grade >= 71) {
        letterIf = "C";
    }
    else if (grade >= 61) {
        letterIf = "D";
    }
    else {
        letterIf = "F";
    }
    var letterSwitch = "";
    switch (true) {
        case grade >= 91:
            letterSwitch = "A";
            break;
        case grade >= 81:
            letterSwitch = "B";
            break;
        case grade >= 71:
            letterSwitch = "C";
            break;
        case grade >= 61:
            letterSwitch = "D";
            break;
        default:
            letterSwitch = "F";
    }
    document.querySelector(".task2output").innerHTML =
        "The Grade is (a) " + letterIf + ", (b) " + letterSwitch;

}

// Task 3
function task_3() {
    var professor = prompt("Who are the lines for?");
    var line = prompt("Write the line");
    var times = Number(prompt("How many times?"));
    for (var i = 1; i <= times; i++) {
        console.log(i + ": " + line);
    }
}

// Task 4
function task_4() {

    var professor = prompt("Who are the lines for?");
    var line = prompt("Write the line");
    var times = Number(prompt("How many times?"));
    var output = "<h2>" + professor + "</h2>";
    var i = 1;
    while (i <= times) {
        output += i + ": " + line + "<br>";
        i++;
    }
    document.querySelector(".task4output").innerHTML = output;
}

// Task 5
const task_5 = () => {
    var professor = prompt("Who are the lines for?");
    var line = prompt("Write the line");
    var times = Number(prompt("How many times?"));
    var output = "<h2>" + professor + "</h2>";
    var i = 1;
    while (i <= times) {
        output += i + ": " + line + "<br>";
        i++;
    }
    document.querySelector(".task5output").innerHTML = output;
};

// Task 6
function task_6() {
    var output = "";

    // First Strategy
    output += "<h2>First Strategy</h2>";
    for (var factor1 = 1; factor1 <= 12; factor1++) {
        for (var factor2 = 1; factor2 <= 12; factor2++) {
            output += factor1 + " x " + factor2 + " = " + (factor1 * factor2) + "<br>";
        }
        output += "<br>";
    }

    // Second Strategy
    output += "<h2>Second Strategy</h2>";
    for (var factor1 = 1; factor1 <= 12; factor1++) {
        output += createTables(factor1);
        output += "<br>";
    }

    // Third Strategy
    output += "<h2>Third Strategy</h2>";
    output += allTables(12);
    document.querySelector(".task6output").innerHTML = output;
}

function createTables(factor, delimiter) {
    var tableOutput = "";
    if (delimiter == undefined) {
        delimiter = 12;
    }
    for (var number = 1; number <= delimiter; number++) {
        tableOutput += factor + " x " + number + " = " + (factor * number) + "<br>";
    }
    return tableOutput;
}

// Third Strategy
function allTables(delimiter) {
    var allOutput = "";
    for (var factor = 1; factor <= 12; factor++) {
        allOutput += createTables(factor, delimiter);
        allOutput += "<br>";
    }
    return allOutput;
}

// Task 7
/*
Hoisting is when JavaScript moves declarations to the top of the scope before code runs.

A) Function Hoisting
Function declarations are fully hoisted, so they can be called before they are written.

B) Variable Hoisting
Variables declared with var are hoisted, but only the declaration is moved.
The value is not assigned until the line of code runs.
*/

// Function Hoisting Example:
sayHello();
function sayHello() {
    console.log("Hello");
}
// Variable Hoisting Example:
console.log(studentName);
var studentName = "Aayush";
/*
ECMA standards helped resolve hoisting confusion by introducing Let & Const.
Let & Const can be hoisted but cannot be used before declaration.
This prevents accidental undefined values.
Because of this, modern JavaScript encourages Let & Const instead of var.
*/