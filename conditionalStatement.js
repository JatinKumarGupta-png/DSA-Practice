//find the greatest of two numbers

const prompt = require("prompt-sync")();

function findGreatestofTwoNumbers(){
    const a = Number(prompt('Enter first number: '));
    const b = Number(prompt('Enter second number: '));  

    if(a > b)  console.log(`${a} `);
    else if(b > a) console.log(`${b} `);
    else console.log(`${a}`);

}

findGreatestofTwoNumbers();

//chech number EVEN or ODD

function checkEvenOrOdd() {
    const num = Number(prompt('Enter an number:'));

    if(num % 2 === 0 ) return "Even Number";
    else return "Odd Number";
}

checkEvenOrOdd();

//check if user is valid voter or not

function checkVoterValid() {
    const name = prompt('Enter your name: ');
    const age = Number(prompt('Enter your age: '));

    if (age >= 18) return `${name} is valid to vote.`;
    else return `${name} is not valid to vote.`;
}

checkVoterValid();

//check if a year is leap year 

function checkLeapYear() {
    const year = Number(prompt('Enter a year:'));

    if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) return `${year} is a leap year.`;
    else return `${year} is not a leap year.`;
}

checkLeapYear();

//calculate final amount after discount using if else statement

function calculateFinalAmount() {
    const ammount = Number(prompt('Enter the amount: '));

    if (ammount > 0  && ammount <= 5000) return `${ammount}`;
    else if (ammount > 5000 && ammount <= 7000) return `${ammount - (ammount * 5/100)}`;
    else if (ammount > 7000 && ammount <= 10000) return `${ammount - (ammount * 10/100)}`;
    else return `${ammount - (ammount * 20/100)}`;
}

calculateFinalAmount();


//calculate Electricity bill based on units consumed

function calculateElectricityBill() {

    const unit = Number(prompt('Enter the number of units consumed: '));
    let bill = 0;

   
    // if (unit > 0 && unit <= 100)  bill = (unit * 4.2)
    // else if (unit > 100 && unit <= 200) bill =(bill + unit * 6)
    // else if ( unit > 200 && unit <= 400)   bill = (bill + unit * 8)
    // else  bill = (bill + unit * 13)

    if (unit <= 100) {
        bill = unit * 4.2;
    }
    else if (unit <= 200) {
        bill = 100 * 4.2 + (unit - 100) * 6;
    }
    else if (unit <= 400) {
        bill = 100 * 4.2 + 100 * 6 + (unit - 200) * 8;
    }
    else {
        bill = 100 * 4.2 + 100 * 6 + 200 * 8 + (unit - 400) * 13;
    }

    return bill.toFixed(1);

}

calculateElectricityBill();