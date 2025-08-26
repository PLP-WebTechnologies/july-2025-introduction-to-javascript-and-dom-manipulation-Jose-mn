// ========== PART 1: VARIABLES AND CONDITIONALS ==========

// Variable declarations
let number = 7;
let message = "The number is: ";

// Display initial variable values
document.getElementById('variable-output').textContent = message + number;

// Conditional example
document.getElementById('check-number').addEventListener('click', function() {
    if (number > 0) {
        document.getElementById('conditional-output').textContent = 
            number + " is a positive number.";
    } else if (number < 0) {
        document.getElementById('conditional-output').textContent = 
            number + " is a negative number.";
    } else {
        document.getElementById('conditional-output').textContent = 
            "The number is zero.";
    }
});

// ========== PART 2: FUNCTIONS ==========

// Function 1: Double a number
function doubleNumber(num) {
    return num * 2;
}

// Function 2: Square a number
function squareNumber(num) {
    return num * num;
}

// Using the functions with button clicks
document.getElementById('double-btn').addEventListener('click', function() {
    let input = parseFloat(document.getElementById('function-input').value);
    if (!isNaN(input)) {
        let result = doubleNumber(input);
        document.getElementById('function-output').textContent = 
            "Double of " + input + " is " + result;
    } else {
        document.getElementById('function-output').textContent = 
            "Please enter a valid number";
    }
});

document.getElementById('square-btn').addEventListener('click', function() {
    let input = parseFloat(document.getElementById('function-input').value);
    if (!isNaN(input)) {
        let result = squareNumber(input);
        document.getElementById('function-output').textContent = 
            "Square of " + input + " is " + result;
    } else {
        document.getElementById('function-output').textContent = 
            "Please enter a valid number";
    }
});

// ========== PART 3: LOOPS ==========

// While loop example (countdown)
document.getElementById('countdown-btn').addEventListener('click', function() {
    let output = "";
    let count = 5;
    
    while (count > 0) {
        output += "Countdown: " + count + "<br>";
        count--;
    }
    output += "Liftoff!";
    
    document.getElementById('loop-output').innerHTML = output;
});

// For loop example (sum numbers 1-10)
document.getElementById('sum-btn').addEventListener('click', function() {
    let total = 0;
    
    for (let i = 1; i <= 10; i++) {
        total += i;
    }
    
    document.getElementById('loop-output').innerHTML = 
        "The sum of numbers from 1 to 10 is: " + total;
});

// ========== PART 4: DOM INTERACTIONS 

// DOM Interaction 1: Change text content
document.getElementById('change-text').addEventListener('click', function() {
    document.querySelector('h1').textContent = "Text Changed Successfully!";
});

// DOM Interaction 2: Change style/color
document.getElementById('change-color').addEventListener('click', function() {
    const colors = ['#f4f4f4', '#e6f7ff', '#fff0e6', '#e6ffe6'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});

// DOM Interaction 3: Add new list item
document.getElementById('add-item').addEventListener('click', function() {
    const list = document.getElementById('demo-list');
    const newItem = document.createElement('li');
    newItem.textContent = "New item " + (list.children.length + 1);
    list.appendChild(newItem);
});