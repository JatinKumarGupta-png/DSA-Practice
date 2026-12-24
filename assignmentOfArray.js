// sum og absolute difference
function sumOfAbsoluteDiffrence(){
    let arr = [1, 2, 3, 4, 5]
    let sum = 0n;
     for (let i=0; i<arr.length;i++){
        for (let j= i+1;j<arr.length;j++){
            let diff = arr[i] - arr[j];
            if (diff> 0n) diff = -diff;
            sum += diff
        }
     }
     return sum;
}
console.log(sumOfAbsoluteDiffrence())

//multiplication of previus and next
function multiOfPreAndNext(){
    let arr = [2, 3, 4]
    const result = [...arr]

    for (let i=0; i<arr.length; i++){
        if (i === 0) result[i] = arr[i] * arr[n+1];
        else if ( i === arr.length-1) result[i] = arr[i-1] * arr[i];
        else result[i] = arr[i-1] * arr[i+1];
    }
    return result;
}
console.log(multiOfPreAndNext())