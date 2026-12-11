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