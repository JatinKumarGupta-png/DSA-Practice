const prompt = require("prompt-sync")();


// ek ek char reverse order me print

function charReverseoneByOne() {
  let s = "karnatka";

  for (let i = s.length - 1; i >= 0; i--) {
    console.log(s.charAt(i)); // s[i] likh sakte haii
  }
}
charReverseoneByOne()


// ab char reverse oneline
function charReverseOneline(){
    let s = "bhopal"
    let rev = "";
    for (let i=s.length-1;i>=0;i--){
        rev = rev + s.charAt(i)
    }
    console.log(rev)

}
charReverseOneline()

//palindrome string check two types

function palindromeFirst(){
    let s = "naman";
    let rev = "";
    for (let i=s.length; i>=0;i--){
        rev = rev + s.charAt(i)
    }
    console.log(rev === s)
}
palindromeFirst()

function pallindromecheckToPointer(){
    let s = prompt("Enter an string: ")

    let i=0, j= s.length-1;
    let isPallindrom = true;

    while(i<j){
        if(s.charAt(i) !== s.charAt(j)){
            isPallindrom = false;
            break
        }
        i++;
        j--;
    }
    console.log(isPallindrom?"Palindrome":"Not Pallindrome")
}
pallindromecheckToPointer()


//toggle Each alphabet of string---->Upercase char convet lowercasechar and lowercase char convert uppercasechar

function toggleAlphabetcheck(){
    let s= prompt("Enter a string: ");
    let ans = "";

    for (let i=0; i<s.length;i++){
        let ascii = s.charCodeAt(i);
       if( ascii >= 65 && ascii <= 90){
            ans += String.fromCharCode(ascii + 32)
        }else if(ascii >= 97 && ascii <=122){
            ans += String.fromCharCode(ascii -32)
        }else {
            ans += str.charAt(i)
        }
    }
    console.log(ans)
}
toggleAlphabetcheck()

//chack prefix in words count

function checkPrefix(){
    let words = ["pat","attention","attendence","attend","practice"]
    let pref = "at";
    let count = 0;

    for (let i=0;i<words.length;i++){
        if(words[i].startsWith(pref)) count++;
    }
    console.log(count)
}
checkPrefix()

//capitalize first and last characters

function capitalizeFirstAndLastChar(){
    let s = "kya halam chalam bhaio.."
    let arr = s.split(" ")
    let ans="";

    for(let i=0; i<arr.length;i++){
        let word = arr[i]
        let first = word.charAt(0).toUpperCase();
        let mid = word.substring(1, word.length-1)
        let last = word.charAt(word.length-1).toUpperCase()

        ans += (first + mid + last)+" ";
    }
    console.log(ans)
}
capitalizeFirstAndLastChar()

function capitalizeEnds(str) {
    let str = "kam Dham bhai bhai "
    let arr = str.split(" ");
    let ans =[];

    for(let i=0;i<arr.length; i++){
        let word = arr[i];

        if (word.length === 1) {
                ans.push(word.toUpperCase());
            continue;
        }
        let first = word.charAt(0).toUpperCase()
        let mid = word.substring(1,word.length-1)
        let last = word.charAt(word.length -1).toUpperCase()

        ans.push(first + mid + last)+" ";
    }
    return ans.join(" ");

}
console.log(capitalizeEnds())

// accept a string and print the frequiency of each character present in the string

//bitmap through

function frequencyString(){
    let s = "malayalam"
    let arr = new Array(128).fill(0)

    for (let i=0; i<s.length;i++){
        let ascii = s.charCodeAt(i);
        arr[ascii] = arr[ascii] +1

    }
    for (let i=0;i<arr.length;i++){
        if(arr[i]>0 && i !== 32)  console.log(String.fromCharCode(i) +"--->"+ arr[i])
    }
}
frequencyString()

// only lowercse ya upeercase
function frequencyString(){
    let s = "malayalam"
    let arr = new Array(26).fill(0)

    for (let i=0; i<s.length;i++){
        let ascii = s.charCodeAt(i);
        arr[ascii -97] = arr[ascii-97] +1

    }
    for (let i=0;i<arr.length;i++){
        //&& i !== 32
         if(arr[i]>0 ) console.log( String.fromCharCode(i + 97) +"--->"+ arr[i])
    }
}
frequencyString()

//sort the words of the sentence
//bobble sort
function wordOfSentenceSortByBubble(){
    let s = " kya ho rha hai , is samay per kya kar rahe ho tum sab"
    let  n = arr.length

    for (let i= 0; i<n-1;i++){
        for ( let j=0;j<n-1-i;j++){
            if ( arr[j] < arr[j+1]){
                let temp = arr[j]
                arr[j] = arr[j+1]
                arr[j+1] = temp
            }
        }
    }
    console.log(arr.join(" "))
}
wordOfSentenceSortByBubble()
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

//check if Two strings are anagram
function isAnagram(){
    let s1 = prompt("Enter an string: ")
    let s2 = prompt("Enter an string: ")
    if (s1.length !== s2.length) return false
    const arr = new Array(26).fill(0)

    for (let i = 0; i < s1.length; i++) {
        arr[s1.charCodeAt(i) - 97]++;
        arr[s2.charCodeAt(i) - 97]--;
    }
    for (let i =0; i< arr.length; i++){
        if (arr[i] !== 0) return false
    }
    return true;
}

// optimize anagram code

function isAnagram() {
    if (s1.length !== s2.length) return false;

    const freq = new Array(26).fill(0);

    for (let i = 0; i < s1.length; i++) {
        freq[s1.charCodeAt(i) - 97]++;
        freq[s2.charCodeAt(i) - 97]--;
    }

    return freq.every(count => count === 0);
}

console.log(isAnagram())

//maximum number of words found in sentences

function mostWordsFound(){
    sentences = [
    "I love programming",
    "JavaScript is very easy to learn",
    "Hello world"
]

    let maxwords = 0;
    for (let i=0; i<sentences.length; i++){
        let words = sentences[i].split(" ")

        if(words.length > maxwords)  maxwords = words.length;
    }
    return maxwords

}
console.log(mostWordsFound())

