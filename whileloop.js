const prompt = require("prompt-sync")();


// reverse Numbers

function reverseNumber() {
    let n = Number(prompt("Enter a Number: ")); 
    let rev = 0;

    while(n>0){
        rev = (rev*10) + (n%10);

        n = Math.floor(n/10)
    }
    console.log(rev);
}
reverseNumber();


// check ISBN number valid or invalid


//1. ye code tabhi chalega jab starting me 0 se start nhihoga ISBN number
function checkIsbnFor10Digit(){
    let n  = Number(prompt("Enter a ISBN number: "));
    let copy = n, count = 0;

    while(n>0){
        count++;
        n = Math.floor(n/10);
    }
console.log("totaol count is: ",count)
    if (count !== 10) return "Invalid ISBN number";
    else {
        let ans = 0;
        while(copy > 0){
            let digit = copy%10;
            ans = ans + (digit * count);
            count--;
            copy = Math.floor(copy/10);

        }
        console.log("ans is: ",ans)
        return ans % 11 === 0 ? "Valid ISBN Number":"Not Valid ISBN Number";
    }
}

console.log(checkIsbnFor10Digit())

//2. ye string me conver karke chalte hai ye 0 wala bhi valid rahega

function checkIsbnFor10DigitString() {
    let n = prompt("Enter an ISBN: ");

    if (n.length !== 10 || !/^\d{10}$/.test(n)) {
        return "Invalid ISBN Number";
    }

    let copy = Number(n);
    let count = 1;
    let ans = 0;

    while (copy > 0) {
        let digit = copy % 10;

        ans = ans + (digit * count);

        count++;
        copy = Math.floor(copy / 10);
    }

    console.log("Sum is:", ans);

    return ans % 11 === 0
        ? "Valid ISBN Number"
        : "Not Valid ISBN Number";
}

console.log(checkIsbnFor10DigitString());


//AUTOMORPHIC number

function calculaeAuthomorphicNumber() {
    let n = Number(prompt("Enter an antomorphic number: "))
    let copy = n, count =0;
    let squre = n*n;

    while(n>0){
        count++;
        n = Math.floor(n/10);
    }

    if(squre%Math.pow(10, count) === copy) {
        return "automorphic number"
    }else return "not automorphic number"
}

console.log(calculaeAuthomorphicNumber())
