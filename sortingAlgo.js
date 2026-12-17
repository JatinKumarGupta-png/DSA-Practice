//


//Bobule sort
function bubuleSort(){
    let arr = [9,6,5,7,8,4,3,90,87,53]
    let n = arr.length;

    for(let i =0; i<=n-1;i++){
        for(let j=0;j<=n-1-i;j++){
            if(arr[j]>arr[j+1]){
                let temp = arr[j];
                arr[j] = arr[j+1]
                arr[j+1] = temp
            }
        }
       
    }
     return arr;
}

console.log(bubuleSort())