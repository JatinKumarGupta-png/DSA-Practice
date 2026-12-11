let prompt = require("prompt-sync")();

//************************NESTED PROGRAMMING/LOOPING************************
//strong number

function checkStrongNUmber(){
    let n = Number(prompt("Enter a strong number: "));

let ans =0, copy=n;

while(n>0){
    let digit = n%10;
    let fact =1;
    for(let i=1; i<=digit; i++){
        fact *= i;
    }
    ans += fact;
    n =Math.floor(n/10);
}

if (copy === ans) console.log("Strong number")
else console.log("not Strong number")
}

checkStrongNUmber();


//****************PATTERN PROGRAMMING*****************

//pattern programming its working on ******(rows and columns)******based

function basePattern(){
    let n = Number(prompt("Enter an NUmber: "))

    for (let i=1; i<=n; i++){
        for(let j=1; j<=n; j++){
            process.stdout.write("* ")
        }
        console.log();
    }
}

basePattern();

//Right angle triangle

function rightAngleTriangle(){
    let n = Number(prompt("Enter a number: "));

    for (let i=1; i<=n; i++){
        for (let j =1; j<=i; j++){
            process.stdout.write("*")
        }
        console.log();
    }
}
rightAngleTriangle()

//Inverted right angle triangle

function invertedRightAngleTriangle(){
    let n = Number(prompt("Enter a number: "));

    for (let i=1;i<=n; i++){
        for (let j=1; j<=n-i+1; j++){
            process.stdout.write("*")
        }
        console.log()
    }
}
invertedRightAngleTriangle();

//mirror right angle traingle

function mirrorRightAngleTriangle(){
    let n = Number(prompt("Enter an number:  "))

    
    for (let i =1; i<=n; i++){
        //space ya inverted
        for (let j=1; j<=n-i; j++){
            process.stdout.write(" ");
        }
        // right angle triangle
        for (let j=1; j<=i; j++){
            process.stdout.write("*")
        }
        console.log()
    }
}
mirrorRightAngleTriangle()

//Pyramid

function pyramidPattern(){
    let n= Number(prompt("Enteer an number: "));

    for (let i=1; i<=n; i++){
        //inverted
        for (let j=1; j<=n-i; j++){
            process.stdout.write(" ");
        }
        //right angle triangle
        for (let j=1; j<=i; j++){
            process.stdout.write(" *")
        }
        console.log();
    }
}
pyramidPattern()
//Inverted Pyramid
function invertedPyramidPattern(){
    let n= Number(prompt("Enteer an number: "));

    for (let i=1; i<=n; i++){
        //inverted
        for (let j=1; j<i; j++){
            process.stdout.write(" ");
        }
        //right angle triangle
        for (let j=1; j<=n-i+1; j++){
            process.stdout.write(" *")
        }
        console.log();
    }
}
invertedPyramidPattern()


// X----pattern (x pattern is working odd numbers)
//(i===j) print star  or ((i+j)===(n+1)) to print star

function patternXBased(){
    let n= Number(prompt("Enter a number: "));

    for (let i=1; i<=n; i++){
        for (let j=1; j<=n; j++){
            if (i === j || (i+j === n+1)) process.stdout.write("*")
            else process.stdout.write("  ")
        }
        console.log()
    }
}
patternXBased()

//V -------- pattern 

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

patternVSafe