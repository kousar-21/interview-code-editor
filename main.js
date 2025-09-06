// 🚀 Problem 1: Reverse a String
// Write a function that takes a string and returns the reversed string.

function reverse(params) {
    return params.split("").reverse().join("")
}

// console.log(reverse("Hello"))


// 🚀 Problem 2: Factorial of a Number (Loop)
// Write a function that calculates the factorial of a number using a loop.

function factorial(number) {
    let result = 1;
    for (let i = 1; i <= number; i++) {
        result *= i;
    }
    return result;
}
// console.log(factorial(5))


// 🚀 Problem 3: Palindrome Check
// English: Write a function that checks if a string is a palindrome (same forward & backward).

function palindrome(params) {
    let match = params.split("").reverse().join("");
    if(match === params){
        return true;
    }
    else{
        return false;
    }
}
// console.log(palindrome("hello"))
// console.log(palindrome("kak"))


// 🚀 Problem 4: Find Max in Array
// English: Return largest number.

function largeNumber(params) {
    let result = params[0];
    for (const per of params) {
        if (result < per) {
            result = per
        }
    }
    return result
}

// console.log(largeNumber([1, 2, 5, 6, 9,]))


// 🚀 Problem 5: Sum of Array
// English: Return sum of all numbers.

function sum(params) {
    let result = 0
    for(const par of params){
        result = result + par
    }
    return result
}

// console.log(sum([1,2,3,4,5,6,7]))


// 🚀 Problem 6: FizzBuzz
// English: Print numbers 1–20, replace multiples of 3 with "Fizz", 5 with "Buzz", both with "FizzBuzz".

function fizzbuzz() {
    for (let i = 1; i <= 20; i++) {
        if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz")
        }
        if(i % 3 === 0 ){
            console.log("Fizz")
        }
        if(i % 5 === 0 ){
            console.log("Buzz")
        }
        else{
            console.log(i)
        }
    }
}

fizzbuzz()


// 🚀 Problem 7: Count Vowels
// English: Count vowels in a string.

function countVowel(params) {
    params = params.toLowerCase()
    let vowel = "aeiou"
    let count = 0;
    for(const par of params){
        if(vowel.includes(par)){
            count++
        }
    }
    return count
}
// console.log(countVowel("Ami  tomay na dekhi tumi amar na hou."))




// 🚀 Problem 8: Remove Duplicates
// English: Remove duplicates from array.

function duplicate(params) {
    let result = [0]
    for (const par of params) {
        if(!result.includes(par)){
            result.push(par)
        } 
    }
    return result
}
// console.log(duplicate([1,2,3,2,6,3]))


// 🚀 Problem 9: Find Second Largest
// English: Find 2nd largest number.

function SecondLargest(params) {
    // 1. Create a Set to remove duplicate numbers.
    // 2. Convert the Set back to an array using the spread operator (...).
    // 3. Sort the array in descending order (from largest to smallest).
    let value = [...new Set(params)].sort((a, b) => b - a)
    return value[1];
}
// console.log(SecondLargest([2,5,6,9,7,5,1,8,6]))



// 🚀 Problem 10: Capitalize Words
// English: Capitalize first letter of each word.

function firstCapital(params) {
    let capital = params[0].toUpperCase()
    let result = params.slice(1)
    return capital + result
}
// console.log(firstCapital("germany and bangladesh"))

function wordCapital(params){
 return params.split(' ').map(word=>word[0].toUpperCase()+word.slice(1)).join(" ")
}
// console.log(wordCapital('russia and japan'))


// 🚀 Problem 11: Find Longest Word in String
// English: Return longest word.

function longgestWord(params) {
    return params.split(' ').reduce((a,b)=> a.length>b.length?a:b)
}
console.log(longgestWord("I am a warrior , i just can't give  up now. I need to reach my goal."))


// 🚀 Problem 12: Check Unique Characters
// English: Check if string has all unique characters.

function uniqueCharacter(params) {
    let uni = [...new Set(params)]
    if(uni.length === params.length){
        return true
    }
    else {
        return false
    }
}
// console.log(uniqueCharacter("abd"))
// console.log(uniqueCharacter("abddolops"))


//problem :- 14
// Write a function that returns all even numbers from a given array.
function evenNumber(data) {
   let even = [];
   for (const dat of data) {
      if (dat % 2 === 0) {
         even.push(dat)
      }

   }
   return even;
}
// console.log(evenNumber([1, 2, 3, 4, 5, 6]))
// console.log(evenNumber([5, 4, 10, 63, 10, 4]))
// console.log(evenNumber([29, 52, 62, 43, 43, 29]))