
const prompt = require("prompt-sync")();

// print a natural numbers 1 to n

function naturalNumber () {
    const n = Number(prompt("Enter a numbers: "));

    for(let i = 1; i <=n ; i++){
        // console.log(i); 
        process.stdout.write(i + " ");
    }
}

naturalNumber();

// print a natural number n to 1

function printNaturalNumber() {
    const n = Number(prompt("Enter a natural number: "));

    for (let i = n; i >= 1; i--) process.stdout.write(i+ " ");
}

printNaturalNumber();

// sum up to n term

function sumUpToNTerms() {
    let sum = 0;
    const n = Number(prompt(" Enetr a number: "));

    for (let i = 1; i<=n ; i++){
        sum = sum + i;
    }
    return sum;
}

console.log(sumUpToNTerms());