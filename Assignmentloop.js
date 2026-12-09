const prompt = require("prompt-sync")();


//Harshad /niven number check

function checkHarshadNumber() {
  let sum = 0;
 
   let n = Number(prompt("Enter a Harshad number: "));
    let original = n;
  do{
    let digit = 0;
   
    digit  = n%10;
    sum +=digit;
    n = Math.floor(n/10);



  }while(n>0)
    
    if (original % sum === 0) return "Harshad NUmber";
    else return "Not Harshad Number"
  


}

console.log(checkHarshadNumber())

//Abundant number 

function chexkAbundantNUmber() {
  let n = Number(prompt("Enter abundant nUmber: "))
  let sum = 0;
  
    for (let i=1; i<=n-1; i++){
      if (n % i === 0) sum += i;
    }
  
    if (sum > n) return "Abundant NUmber";
    else return "Not Abundant Number"
}

console.log(chexkAbundantNUmber())


//finding Prime Factors of a number

function checkPrimeFactors() {
    let n = Number(prompt("Enter primefacotr Number: "));
    let factors = [];

    for (let i=2; i<=n; i++){
       while(n % i === 0){
         factors.push(i);
         n = n/i
       
       }
    }
    return factors;
}
console.log(checkPrimeFactors())


//or optimization  code

function checkPrimeFactors() {
    let n = Number(prompt("Enter prime factor Number: "));
    let factors = [];

    for (let i = 2; i * i <= n; i++) {
        while (n % i === 0) {
            factors.push(i);
            n = n / i;
        }
    }
    if (n > 1)  factors.push(n);
  
    return factors;
}

console.log(checkPrimeFactors());