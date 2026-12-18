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

//
let arr = [9,8,1,4,10,24,5]
let n = arr.length;
 for(let i=0;i<n-1;i++){
    let min = i;
    for (let j = i+1;j<n;j++){
        if (arr[j]<arr[min]) min =j;

    }
    if (min != i){
        let temp = arr[min]
        arr[min] = arr[i]
        arr[i] = temp
    }
 }
 return arr;

 // Insertion sort
 function insertionSort(){
    let arr = [9,8,2,3,5,20,30,12]
    let n = arr.length;

    for(let i=1; i<n;i++){
        let key = arr[i];
        let j = i-1

        while(j>=0 && arr[j]>key){
            arr[j+1] = arr[j];
            j--;
        }
        arr[j+1] = key;
    }
    return arr;
 }
 
console.log(insertionSort());