let prompt = require('prompt-sync')()

// sum of to integers
class Solution {
    static main() {
        const a = Number(prompt('Enter first number: '));
        const b =  Number( prompt('Enter second number: '));

        console.log(a + b);
    }
}

Solution.main();

// greet the User

function greetUser(){
    const name = prompt('Enter your name: ');
    const age = Number(prompt('Enter your age: '));

    console.log(`Hello ${name} you are ${age} years old.`);
}

greetUser();

//swap two numbers

function swapTwoNumbers() {
    let a = Number(prompt('Enter first Number: '));
    let b = Number(prompt('Enter second number: '));

    console.log(`Before swapping: a = ${a}, b = ${b}`);

    let temp = a;
    a = b;
    b = temp;

    console.log(`After swapping: a = ${a}, b = ${b}`);
}

swapTwoNumbers();

//swap two number without using third variable

function swapWithoutThirdVariable() {
    let a = Number(prompt('Enter first Number: '));
    let b = Number(prompt('Enter second number: '));    

    console.log(`Before swapping: a = ${a}, b = ${b}`);

    a= a+b;
    b= a-b;
    a= a-b;

    console.log(`After swapping: a = ${a}, b = ${b}`);
}

swapWithoutThirdVariable();

// calculate compound interest

function calculateCompoundInterest() {
    const principal = Number(prompt('Enter the principal amount: '));
    const rate = Number(prompt('Enter the annual interest rate (in %): '));
    const time = Number(prompt('Enter the time in years: '));
    const n = Number(prompt('Enter the number of times interest is compounded per year: '));

    const amount = principal * Math.pow(1 + rate/n, (n * time));
    const compoundInterest = amount - principal;

    console.log(`The compound interest is: ${compoundInterest.toFixed(2)}`);
}

calculateCompoundInterest();