let prompt= require("prompt-sync")();

// function printRightTriangleNumbers() {
//     let n = Number(prompt("Enter an number:"))
//     let start;
//     // Write your logic here
//     for (let i=1;i<=n;i++){
//         for (let j=1;j<=i;j++){
//             process.stdout.write(` ${j}`)
//         }
//         console.log();
//     }
// }
// printRightTriangleNumbers()

function patternVSafe(){
    let n = Number(prompt("ENter a number: "))

    for (let i=1; i<=n; i++){
        for (let j=1; j<=2*n-1; j++){
           if (i === j|| j === 2*n-i) process.stdout.write("*");
           else process.stdout.write(" ")
        }
        console.log()
    }
}

patternVSafe()

//2 method(alphabetical order mein sort) sentences sorts
function sortSentences(){
    let s = [
    "I love programming",
    "JavaScript is easy to learn",
    "Practice makes a man perfect",
    "Coding is fun",
    "I am learning data structures and algorithms"
];

return s.map(
    sentence => sentence.split(" ").sort().join(" "));
}
console.log(sortSentences())