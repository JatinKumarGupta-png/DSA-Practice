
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


//factorial  of a number

function calculateFactorial() {
    let factorial = 1;
    const n = Number(prompt("Enter a number: "))
    
    for (let i = 1; i <= n; i++){
        factorial = factorial * i;
    }
    return factorial;
}

console.log(calculateFactorial());

// print all factors of a number

function calculateAllFactors() {
    const n = Number(prompt("Enter a number : "))
   
    for (let i= 1;i<=n; i++ ){
        if (n%i === 0) {
            process.stdout.write(i + " ");
        }
    
   }
   
}
calculateAllFactors()

// sum of even and odd Numbers in a Range

function sumOfEvenOddNumbersRange() {
    const n = Number(prompt("Enter a number: "));
    let evenSum = 0;
    let oddSum = 0;

    for (let i = 1; i<= n; i++) {
        if (i%2 === 0) evenSum += i;
        else oddSum += i;
    }
    return [evenSum, oddSum]
}

sumOfEvenOddNumbersRange();


//check if a number is prime

function checkPrimeOrNot(){
    const n = Number(prompt("Enter a numbers: "))
    if(n<=1) return "Not Prime"
    for (let i=2; i<n; i++){
        if(n % i === 0) return "Not Prime";
        
    }
    return "Prime"
}

console.log(checkPrimeOrNot());

//calculate Power of a number /power = base ^exponent


function calculatePower() {
    const base = Number(prompt("Enter a base number: "));
    const exponent = Number(prompt("Enter a exponent Number: "));
    let result =1;

    for (let i =1; i<= exponent; i++){
        result *= base;
    }
    return result;
}

console.log(calculatePower());


//Strong Number kya hota hai?
//Aisa number jiske har digit ke factorial ka sum, original number ke equal ho, use Strong Number kehte hain.

function calculateStrongNumbers() {
    let n = Number(prompt("Enter a number: "));
    let original = n;
    let sum = 0;

    while (n>0) {
        let digit = n%10;
        let fact = 1;
        for (let i=1; i<= digit; i++) fact *= i;

        sum += fact;
        n = Math.floor(n/10);
    }

    return sum === original ? "Strong Number":"Not Strong Number";
}

console.log(calculateStrongNumbers())