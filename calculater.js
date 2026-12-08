const prompt = require("prompt-sync")();


const state = {
  history: [],
  memory: 0,
  lastResult: null,
};

// OPERATIONS Karna 

const operations = Object.freeze({

  1: {
    name: "Addition",
    inputs: 2,
    calculate: ([a, b]) => a + b,
    expression: ([a, b]) => `${a} + ${b}`,
  },

  2: {
    name: "Subtraction",
    inputs: 2,
    calculate: ([a, b]) => a - b,
    expression: ([a, b]) => `${a} - ${b}`,
  },

  3: {
    name: "Multiplication",
    inputs: 2,
    calculate: ([a, b]) => a * b,
    expression: ([a, b]) => `${a} * ${b}`,
  },

  4: {
    name: "Division",
    inputs: 2,
    calculate: ([a, b]) => {
      if (b === 0) {
        throw new Error("Cannot divide by zero");
      }

      return a / b;
    },
    expression: ([a, b]) => `${a} / ${b}`,
  },

  5: {
    name: "Modulus",
    inputs: 2,
    calculate: ([a, b]) => {
      if (b === 0) {
        throw new Error("Cannot perform modulus by zero");
      }

      return a % b;
    },
    expression: ([a, b]) => `${a} % ${b}`,
  },

  6: {
    name: "Power",
    inputs: 2,
    calculate: ([a, b]) => a ** b,
    expression: ([a, b]) => `${a} ^ ${b}`,
  },

  7: {
    name: "Percentage",
    inputs: 2,
    calculate: ([a, b]) => (a * b) / 100,
    expression: ([a, b]) => `${b}% of ${a}`,
  },

  8: {
    name: "Square Root",
    inputs: 1,
    calculate: ([a]) => {
      if (a < 0) {
        throw new Error("Square root of negative number is not supported");
      }

      return Math.sqrt(a);
    },
    expression: ([a]) => `√${a}`,
  },

});


//  MENU DISPLAY Karna


function showMenu() {

  console.log("\n========== ADVANCED CALCULATOR ==========");

  console.log("\n--- Mathematical Operations ---");
  console.log("1. Addition");
  console.log("2. Subtraction");
  console.log("3. Multiplication");
  console.log("4. Division");
  console.log("5. Modulus");
  console.log("6. Power");
  console.log("7. Percentage");
  console.log("8. Square Root");

  console.log("\n--- History ---");
  console.log("9. Show History");
  console.log("10. Clear History");

  console.log("\n--- Memory Operations ---");
  console.log("11. M+ (Memory Add)");
  console.log("12. M- (Memory Subtract)");
  console.log("13. MR (Memory Recall)");
  console.log("14. MC (Memory Clear)");

  console.log("\n15. Exit");

  console.log("=========================================");
}

// VALID USER INPUT Lena

function getNumber(message) {

  while (true) {

    const input = prompt(message).trim();

    if (input === "") {
      console.log("Input cannot be empty!");
      continue;
    }

    const number = Number(input);

    if (Number.isFinite(number)) {
      return number;
    }

    console.log("Please enter a valid number!");
  }

}
// EXECUTE MATHEMATICAL OPERATION Manage karna 

function executeOperation(choice) {

  const operation = operations[choice];

  const values = [];

  for (let i = 0; i < operation.inputs; i++) {

    const message =
      operation.inputs === 1
        ? "Enter a number: "
        : i === 0
          ? "Enter first number: "
          : "Enter second number: ";

    values.push(getNumber(message));
  }

  try {

    const result = operation.calculate(values);

    if (!Number.isFinite(result)) {
      throw new Error("Result is outside the supported numeric range");
    }

    const expression = operation.expression(values);

    state.lastResult = result;

    state.history.push({
      expression,
      result,
      date: new Date().toLocaleString(),
    });

    console.log("\n---------- RESULT ----------");
    console.log(`${expression} = ${result}`);
    console.log("----------------------------");

  } catch (error) {

    console.log("Error:", error.message);

  }

}
// 6. CALCULATION History Manage karna 


function showHistory() {

  if (state.history.length === 0) {
    console.log("\nNo calculation history found!");
    return;
  }

  console.log("\n========== CALCULATION HISTORY ==========");

  state.history.forEach((item, index) => {

    console.log(`${index + 1}. ${item.expression} = ${item.result}`);
    console.log(`   Date: ${item.date}`);

  });

  console.log("=========================================");

}


function clearHistory() {

  if (state.history.length === 0) {
    console.log("History is already empty!");
    return;
  }

  const confirm = prompt("Are you sure? (y/n): ")
    .trim()
    .toLowerCase();

  if (confirm === "y") {

    state.history.length = 0;

    console.log("History cleared successfully!");

  } else {

    console.log("History clearing cancelled!");

  }

}

// MEMORY Manage karna

function updateMemory(type) {

  if (state.lastResult === null) {

    console.log("No calculation result available!");
    return;

  }

  const newMemory =
    type === "add"
      ? state.memory + state.lastResult
      : state.memory - state.lastResult;

  if (!Number.isFinite(newMemory)) {

    console.log("Memory value is outside the supported range!");
    return;

  }

  state.memory = newMemory;

  console.log("Memory:", state.memory);

}


function recallMemory() {

  state.lastResult = state.memory;

  console.log("Memory recalled:", state.memory);

}


function clearMemory() {

  state.memory = 0;

  console.log("Memory cleared successfully!");

}
//  MAIN CALCULATOR FUNCTION

function calculator() {

  console.log("\nWelcome to Advanced JavaScript Calculator!");

  while (true) {

    showMenu();

    const choice = prompt("Enter your choice: ").trim();

    // Exit
    if (choice === "15") {

      console.log("Thank you for using Calculator!");
      break;

    }

    // Mathematical Operations
    if (Object.prototype.hasOwnProperty.call(operations, choice)) {

      executeOperation(choice);

      continue;

    }

    // Other Operations
    switch (choice) {

      case "9":
        showHistory();
        break;

      case "10":
        clearHistory();
        break;

      case "11":
        updateMemory("add");
        break;

      case "12":
        updateMemory("subtract");
        break;

      case "13":
        recallMemory();
        break;

      case "14":
        clearMemory();
        break;

      default:
        console.log("Invalid choice! Please select 1-15.");

    }

  }

}

calculator();