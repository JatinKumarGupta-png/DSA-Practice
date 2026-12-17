const prompt = require("prompt-sync")();


//linear search
function linearSearch() {
  let arr = [12, 15, 34, 89, 32, 47, 48, 38];
  let t = Number(prompt("Enter an search element: "));
  let index = -1;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == t) {
      index = i;
      break;
    }
  }
  console.log(index === -1 ? "not found" : "found at : " + index + "index");
}
linearSearch();

// binary search

function binarySearch() {
  let arr = [2, 4, 5, 8, 6, 34, 32, 23, 89, 68];
  let t = Number(prompt("Enter an serch element: "));

  let st = 0,
    end = arr.length - 1,
    index = -1;

  while (st <= end) {
    let mid = Math.floor((st + end) / 2);
    if (arr[mid] === t) {
      index = mid;
      break;
    } else if (arr[mid] < t) st = mid + 1;
    else end = mid - 1;
  }
  return index === -1
    ? "element not found"
    : "ellement found at : " + index  + " index";
}

console.log(binarySearch())