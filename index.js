//Question 1:
function helloWorld() {
    console.log("Hello World")
}

helloWorld();


//Question 2:
function sum(a, b) {
    return a+b;
}

const input = "5 7"; // example input
const [a, b] = input.split(" ").map(Number);

console.log(sum(a, b));

//Question 3:
function evenOrOdd(n) {
    if(n % 2 == 0){
        return "This is even"
    }
    if(n % 2 == 1){
        return "This is odd"
    }
}

const input3 = "10";
const n = Number(input3);

console.log(evenOrOdd(n));

//Question 4: 
function arraySum(arr) {
    // Write your code here
    return arr.reduce(function(a,b){
        return a+b;
    }, 0)

    
}

const input4 = "1 2 3 4 5";
const arr = input4.split(" ").map(Number);

console.log(arraySum(arr));

//Question 5:
function findMax(a) {
 
    // OPITION 1:
    // let sorted = a.sort((a, b) => a - b);
    // return sorted[sorted.length -1];

    // OPTION 2: 
    // const max = Math.max(...a);
    // return max;

    //OPTION 3:
    let max = a[0];
    for(let i = 0; i < a.length; i++){
        let element = a[i];
        if(element > max){
            max = element;
        }
    }
    return max;

}

const input5 = "10 5 20 8";
const arr5 = input5.split(" ").map(Number);

console.log(findMax(arr5));

//Question 6: 
function reverseString(str) {
    // Write your code here
    let splitStr = str.split("");
    return splitStr.reverse().join("");
}

const input6 = "hello";
console.log(reverseString(input6));

//Question 7:

function countVowels(str) {
    // Write your code here
    
    let splitStr = str.split("");

    let count= 0;
    for(const i of splitStr){
        if(isVowel(i)){
            count = count + 1;
        }
    }

    return count;

}

function isVowel(letter) {
    let vowels = [ "a", "e", "i", "o", "u"];
    for(const i of vowels) {
        if(i == letter){
            return true;
        }
    }
    return false;
}

const input7 = "javascript";
console.log(countVowels(input7));

// Question 8:
function factorial(n) {
    // Write your code here
    let result = 1;
    for(let i = 1; i <= n; i++){
       result = i * result;
    }
    return result;

}


const input8 = "5";
const number = Number(input8);

console.log(factorial(number));

// Question 9:
function isPalindrome(str) {
    // Write your code here
    const strArr = str.split("");

    const strRvrs = str.split("").reverse();

    for (let i = 0; i <= strArr.length; i++){
        if(strArr[i] != strRvrs[i]){
            return false;
        }
    }
    return true;
    

}

const input9 = "madam";
console.log(isPalindrome(input9));

//Question 10:
function fizzBuzz(n) {
    // Write your code here
    if(n % 3 === 0 && n % 5 === 0){
        console.log("This is a fizzBuzz number!")
    }
    else{
        console.log("This is not fizzbuzz number")
    }
}

const inputTen = "15";
const numberTen = Number(inputTen);

fizzBuzz(numberTen);
