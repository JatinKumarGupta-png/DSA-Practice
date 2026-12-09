const prompt = require("prompt-sync")();

// Menu Driven Calculator
function Calculator() {
  let n;

  do {
    console.log("\n----- SIMPLE CALCULATOR -----");
    console.log("Press 1 for Addition");
    console.log("Press 2 for Subtraction");
    console.log("Press 3 for Multiplication");
    console.log("Press 4 for Division");
    console.log("Press 5 for Modulus");
    console.log("Press 6 for Exit");

    n = Number(prompt("Enter your choice: "));

    if (n >= 1 && n <= 5) {
      let a = Number(prompt("Enter first number: "));
      let b = Number(prompt("Enter second number: "));

      switch (n) {
        case 1:
          console.log("Addition: " + (a + b));
          break;

        case 2:
          console.log("Subtraction: " + (a - b));
          break;

        case 3:
          console.log("Multiplication: " + (a * b));
          break;

        case 4:
          if (b === 0) {
            console.log("Cannot divide by zero");
          } else {
            console.log("Division: " + (a / b));
          }
          break;

        case 5:
          if (b === 0) {
            console.log("Cannot perform modulus by zero");
          } else {
            console.log("Modulus: " + (a % b));
          }
          break;
      }
    } 
    else if (n === 6) {
      console.log("Calculator Closed!");
    } 
    else {
      console.log("Invalid Choice!");
    }

  } while (n !== 6);
}

Calculator();



