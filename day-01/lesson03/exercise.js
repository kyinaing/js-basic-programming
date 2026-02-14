//Exercise 1: Calculate Area
console.log("=============Exercise 1: Calculate Area==================")

const width = 10;
const height = 5;
// Calculate and print the area
const area = width * height;
console.log(`The area of rectangle is ${area}`);

//Exercise 2: Temperature Converter
console.log("=============Exercise 2: Temperature Converter ==================")

const celsius = 25;
// Calculate and print Fahrenheit
const fahrenheit = (celsius * 9/5) + 32;

console.log(`The fahrenheit is ${fahrenheit}`);


//Exercise 3: Even or Odd
console.log("=============Exercise 3: Even or Odd ==================")

const number = 8;
const isEven = number % 2 === 0;
console.log(`${number} is even:${isEven}`)

if (isEven) {
    console.log(`${number} is even.`);
} 
else {console.log(`${number} is odd.`);}


//Exercise 4: Age Verification
console.log("=============Exercise 4: Age Verification ==================")

const age = 20;
const isRegistered = true;
const canVote = age >= 18 && isRegistered;

console.log(`Can vote: ${canVote}`);


//Exercise 5: Shopping Discount
console.log("=============Exercise 5: Shopping Discount ==================")

const requiredItem = 5;
const requiredAmount = 50;

const itemCount = 3;
const totalSpent = 60;
const getsDiscount = itemCount >= requiredItem || totalSpent >= requiredAmount;
console.log(`Gets discount: ${getsDiscount}`);

