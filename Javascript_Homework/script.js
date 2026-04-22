//BMI Calculator
let weight = 70;
let height = 1.75;
let BMI = weight/ (height * height);
console.log("BMI : " + BMI);

//Discount Calclator

function applyDiscount(price, discountPercent) {
    let discountAmount = (price * discountPercent)/100;
    let finalPrice = price - discountAmount;
    console.log("Final Price after discount: " + finalPrice);
}
applyDiscount(5000, 15);

//Array Maximum
function findMax(numbers) {
    return Math.max(...numbers);
    
}
const numbers =[45, 78, 23, 91, 67, 34];
console.log("Maximum number: " + findMax(numbers));

//Palindrome Checker
function isPalindrome(word) {
    let reversedWord = word.split('').reverse().join('');
    return word === reversedWord;
}
console.log("Is 'racecar' a palindrome? " + isPalindrome("racecar"));
console.log("Is 'hello' a palindrome? " + isPalindrome("hello"));

function calculateLoan(principal, rate, years) {
    let interest = (principal * rate * years) / 100;
    let totalRepay = principal + interest; 
    return totalRepay;
}
console.log("Total Repayment : " + calculateLoan(1000000, 12, 3));
