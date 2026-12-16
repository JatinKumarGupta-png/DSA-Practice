//sum of absolute difference

function sumOfAbsoluteDiff(){
    let arr = [2n, 4n, 6n, 8n, 10n];
    let sum =0n;
    for (let i=0; i<arr.length; i++){
        for (let j= i+1; j<arr.length;j++){
            let diff = arr[i] - arr[j];
            if(diff < 0n) diff = - diff;
            sum += diff;
        }
    }
    return sum
}
console.log(sumOfAbsoluteDiff())