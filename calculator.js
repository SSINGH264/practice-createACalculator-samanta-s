//Listing out all the math calculation are as follows: 

//Absolute Value Calculation
function absoluteValue(num) {
  return Math.abs(num);
}
// Power Calculation
function power(base, exponent) {
  return Math.pow(base, exponent);
}
//Square Root
function squareRoot(num) {
  return Math.sqrt(num);
}
//Maximum and Minimum 
function findMax(numbers) {
  return Math.max(...numbers);
}

function findMin(numbers) {
  return Math.min(...numbers);
}

// Random Number Generator
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//Custom Rounding
function roundTo(num, decimals) {
  return Number(num.toFixed(decimals));
}

const readline = require('readline-sync'); // to read user input

let keepOnGoing = true; // allows the user to return to menu



//Calculator Menu with a loop
while (keepOnGoing) {
  console.log(`\nWelcome to the calculator! Please select an option:
1 - Absolute Value Calculation
2 - Power Calculation
3 - Square Root
4 - Maximum and Minimum
5 - Random Number Generator 
6 - Custom Rounding`);

  const choice = readline.question("Enter the number of your choice: ");

  if (choice === "1") { // Absolute Value
    let input = parseFloat(readline.question("Enter a number: "));
    console.log("Absolute Value:", absoluteValue(input));

  } else if (choice === "2") { // Power
    let base = parseFloat(readline.question("Enter the base: "));
    let exponent = parseFloat(readline.question("Enter the exponent: "));
    console.log(`${base} raised to the power of ${exponent} is:`, power(base, exponent));

  } else if (choice === "3") { // Square Root
    let input = parseFloat(readline.question("Enter a number: "));
    if (input < 0) {
      console.log("Cannot calculate the square root of a negative number.");
    } else {
      console.log("Square Root:", squareRoot(input));
    }

  } else if (choice === "4") { // Max and Min
    let input = readline.question("Enter numbers separated by commas: ");
    let numbers = input.split(",").map(n => parseFloat(n.trim()));
    console.log("Maximum:", findMax(numbers));
    console.log("Minimum:", findMin(numbers));

  } else if (choice === "5") { // Random number
    let min = parseInt(readline.question("Enter the minimum value: "));
    let max = parseInt(readline.question("Enter the maximum value: "));
    if (min > max) {
      console.log("Minimum value cannot be greater than maximum value.");
    } else {
      console.log("Random Number:", randomInt(min, max));
    }

  } else if (choice === "6") { // Custom Rounding
    let num = parseFloat(readline.question("Enter a number: "));
    let decimals = parseInt(readline.question("How many decimal places? "));
    console.log("Rounded number:", roundTo(num, decimals));

  } else {
    console.log("Sorry! That is an Invalid choice.");
  }

  // Ask user if they want to continue with other calculations
  let calculateAgain = readline.question("\nWould you like to do another calculation? (yes/no): ").toLowerCase();
  if (calculateAgain !== "yes") {
    keepOnGoing = false;
    console.log("Thanks for using the calculator. Goodbye!");
  }
}