// Task-1: 
// Write a function to convert temperature from Celsius to Fahrenheit.

const Fahrenheit=(Celsius) => console.log("Fahrenheit:", Celsius*1.8+32);
Fahrenheit(0);

// Task-2: 
// You are given an array of numbers. Count how many times the a number is repeated in the array. 
// sample-input: numbers = [5,6,11,12,98, 5] 
// find: 5 
// output: 2 
// sample-input: 
// numbers = [5,6,11,12,98, 5] 
// find: 25 
// output: 0 



function Value_find(numbers,find){
    let count =0;
    for (let i=0 ; i < numbers.length ;i++ ){
        if (numbers[i]==find){
            count++
        }
    }
    console.log("Output:",count);
 }
 let numbers = [5,6,11,12,98, 5];
 Value_find(numbers,5);
 Value_find(numbers,25);


//  Task-3: 
// Write a function to count the number of vowels in a string. 

function countVowels(str) {
    let vowels = "aeiouAEIOU";
    let count = 0;

    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("Hello World")); // 3


// Task-4: 
// Write a function to find the longest word in a given string. 
// sample-input: I am learning Programming to become a programmer 
// sample-output: Programming 




function findLongestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}


console.log(findLongestWord("I am learning Programming to become a programmer"));


// Task-5: 
// Generate a random number between 10 to 20. 


function randomNumber() {
    return Math.floor(Math.random() * 11) + 10;
}


console.log(randomNumber());


// Task -6: 
// Find the lowest number in the array below. 
// const heights2 = [167, 190, 120, 165, 137]; 

const heights2 = [167, 190, 120, 165, 137];

function findLowest(numbers) {
    let min = numbers[0];

    for (let num of numbers) {
        if (num < min) {
            min = num;
        }
    }
    return min;
}

console.log(findLowest(heights2)); 


// Task-8: 
// Your task is to calculate the total budget required to buy electronics: 
// laptop = 35000 tk 
// tablet = 15000 tk 
// mobile = 20000 tk 
// Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets, 
// and mobile and returns the total money required. 



function calculateElectronicsBudget(laptopQty, tabletQty, mobileQty) {
    const laptopPrice = 35000;
    const tabletPrice = 15000;
    const mobilePrice = 20000;

    return (laptopQty * laptopPrice) +
           (tabletQty * tabletPrice) +
           (mobileQty * mobilePrice);
}

console.log(calculateElectronicsBudget(1, 2, 1)); 