function arr(){
    let arr = [20, 30, 35, 45, 67, 34];

arr.push(100)//inserting from last
arr.pop();//delting from last
arr.unshift(45)//insertion from first
arr.shift()//deletion from first

console.log(arr)

}

arr();

function array(){
    let arr = [10, 20, 30, 40, 50]
    for (let i=0; i<arr.length; i++){
        console.log(arr(i))
    }
}


function legtharr(){
    // js me lenth dene per bhi ye fixed size nhi hai ye dynamic type ka hai but java or c++ me ye fixd size ka hota hai

    let arr = new Array(3).fill(true)
    //arr me multiple type value de sakte hai js me
    arr[0] = 10; 
    arr[1] = 10; 
    arr[2] = 10; 
    arr[3] = 10; 
    arr[4] = 30;
    console.log(arr) 

}
legtharr();
// length ke biond data push hota hai js me
let arr = new Array(3)
arr.push(100);
console.log(arr)


let prompt = require("prompt-sync")();

let n = Number(prompt("Enter size of array "))
let arr = new Array (n)

for (let i=0; i<arr.length; i++){
    arr(i) = Number(prompt("Enter a value: "))
}
console.log(arr)


//sum of array's  

function sumofElement(){
    let arr = [10, 20, 30, 40, 50]

    for (let i=0; i<arr.length; i++){
        sum += arr[i]
    }
    console.log(sum);
}
sumofElement()

// Max element from aarray ---- comparision karenege


function maxElementFind(){
    let arr = [ 20 , 30, 64, 54, 78, 43]
    let max = arr[0];

    for (let i=0; i<arr.length; i++){
        if(arr[i]>max){
            max = arr[i]
        }
    }
    console.log(max)
}
maxElementFind()
//find the greatest element and its index ka matlab kya hai
function maxandIndexfind(){
    let max = arr[0]
    let index =0;
    for (let i=0; i<arr.length;i++){
        if(arr[i] > max){
            sum += arr[i]
            index = i;
        }
    }return [max , index]
}
maxandIndexfind()

//second max element from array

function secondMaxFind(){
    let arr = [20, 30, 54,39,76,55,42]
    let max = Math.max(arr[0], arr[1])
    let sMax = Math.min(arr[0], arr[1])

    for (let i=0; i<arr.length; i++){
        if(arr[i]>max){
            sMax = max;
            max = arr[i]
        }else if (arr[i]>sMax && arr[i] !=max){
            sMax = arr[i]
        }
    }
    console.log(sMax)
}
secondMaxFind()

//reverse the array---------- 2types
//1 -----extra space and 2---- without extraspace

function reverseArray(){
    let arr = [20, 40, 79, 83, 54]
    let temp = new Array(arr.length)

    let i = arr.length-1;
    for (let j=0; j<temp.length;j++){
        temp(j) = arr[i];
        i--;
    }
    console.log(arr)
    console.log(temp)
}
reverseArray();

function withoutExteaspaceReverseArray(){
    let arr = [20, 40, 79, 83, 54]
    let i =0, j= arr.length-1;

    while(i<j){
        //swap karna value ko
        let temp = arr[i];
        arr[i] = arr[j]
        arr[j] = temp
        i++
        j--

    }
    console.log(arr)

}
withoutExteaspaceReverseArray()
//all zerose to left and all ones to right




//rotation problems

let arr = [1,2,3,4,5,6]

let temp = arr[0]
for(let i=1;i<arr.length;i++){
    arr[i-1] = arr[i]
}
arr[arr.length-1] = temp
console.log(arr)



// array left rotation by k elements

let arr = [1,2,3,4,5,6,7]
let k=2;

for(let j=1;j<=k;j++){
    let temp = arr[0]
    for(let i =1;i<arr.length;i++){
        arr[i-1] = arr[i]

    }
    arr[arr.length-1] = temp
    
}
console.log(arr)


//calculate sum and mean of array elements

function sumandMeancalculate(){
    let arr = [12, 23,24,25,13]
    let n = arr;
    sum = 0;
    for (let i=0; i<arr.length; i++){
        sum += arr[i]
    }
    let mean = sum /n;
    return [sum , mean.toFixed(1)]
}
sumandMeancalculate();



//move zero without extra space

function moveZeroWithoutExtraSpace(){
    let arr = [1,0,0,1,0,1,0,1,0]
    let j=0;
    for(let i=0; i<arr.length;i++){
        if(arr[i] === 1){
            let temp = arr[i]
            arr[i]= arr[j]
            arr[j] = temp
            j++
        }
    }
    return arr;
}