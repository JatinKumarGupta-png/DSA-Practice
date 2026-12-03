//compound Interest calculation

const prompt = require("prompt-sync")();

function calculateCompoundInterest() {
    const principal = Number(prompt('Enter the principal amount:'));
    const rate = Number(prompt('Enter the annual interest rate (in %): '));
    const time = Number(prompt('Enter the time in years: '));
    const n = Number(prompt('Enter the number of times interest is compounded per year: '));

    const amount = principal * Math.pow((1 + (rate / (n * 100))), n * time);
    const compoundInterest = amount - principal;

    console.log(`The compound interest is : ${compoundInterest.toFixed(2)}`);
}

calculateCompoundInterest();

//calculate area of tringle using herons formula

function calculateTriangleArea() {
    const a = Number(prompt('Enter the length of side a: '));
    const b = Number(prompt('Enter the length of side b: '));
    const c = Number(prompt('Enter the length of side c: '));

    const s = (a + b + c)/ 2;
    const area = Math.sqrt(s * (s-a) * (s-b) * (s-c));

    console.log(`The area of the tringle is: ${area.toFixed(2)}`);
}

calculateTriangleArea();

//calculate circumference and Area of a circle

function calculateCircumferenceAndArea() {
    const radius = Number(prompt('Enter the radius of the circle: '));
    const circumference = 2 * Math.PI * radius;

    console.log(`The circumference of the circle is: ${circumference.toFixed(2)}`);

    const r = Number(prompt('Enter the radius of the area: '));
    const area = Math.PI * r * r;

    console.log(`The area of the circle is: ${area.toFixed(2)}`);
}

calculateCircumferenceAndArea();