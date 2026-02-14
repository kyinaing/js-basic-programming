//Example 1: Temperature Converter
console.log("=====Example 1: Temperature Converter=====");
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

console.log(`25°C = ${celsiusToFahrenheit(25)}°F`); // 77°F
console.log(`77°F = ${fahrenheitToCelsius(77)}°C`); // 25°C

//Example 2: Validation Function
console.log("=====Example 2: Validation Function=====");
function isValidAge(age) {
  return age >= 0 && age <= 120;
}
console.log(isValidAge(25)); // true
console.log(isValidAge(-5)); // false
console.log(isValidAge(150)); // false

//Example 3: Greeting Based on Time
console.log("=====Example 3: Greeting Based on Time=====");
function greetByTime(hour) {
  if (hour >= 5 && hour < 12) {
    return "Good Morning!";
  } else if (hour >= 12 && hour < 18) {
    return "Good afternoon!";
  } else if (hour >= 18 && hour < 22) {
    return "Good evening!";
  } else {
    return "Good night!";
  }
}

console.log(greetByTime(9)); // Good morning!
console.log(greetByTime(14)); // Good afternoon!
console.log(greetByTime(20)); // Good evening!

//Example 4: Calculate Discount
console.log("=====Example 4: Calculate Discount=====");
function calculateDiscount(price, discountPercent) {
  const discount = price * (discountPercent / 100);
  return price - discount;
}
const originalPrice = 100;
const finalPrice = calculateDiscount(originalPrice, 20);
console.log(`Original: $${originalPrice}, Final: $${finalPrice}`);
// Output: Original: $100, Final: $80

//Exercise 1: Rectangle Area
console.log("=====Exercise 1: Rectangle Area=====");
// Create a function that calculates the area of a rectangle:

function calculateRectangleArea(width, height) {
  // Your code here
  return width * height;
}

console.log(`The rectangle area is ${calculateRectangleArea(35, 100)}`);
console.log(`The rectangle area is ${calculateRectangleArea(56, 70)}`);
console.log(`The rectangle area is ${calculateRectangleArea(23, 300)}`);

//Exercise 2: Even or Odd
console.log("=====Exercise 2: Even or Odd=====");
// Create a function that returns true if a number is even, false if odd:

function isEven(num) {
  // Your code here
  return num % 2 === 0;
}

const num = 11;

console.log(`The number of ${num} is Even: ${isEven(num)}`);

//Exercise 3: Max of Two Numbers
console.log("=====Exercise 3: Max of Two Numbers=====");
// Create a function that returns the larger of two numbers:

function max(a, b) {
  // Your code here
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

console.log(`The max number is ${max(4, 9999)}`);

//Exercise 4: Full Name
console.log("=====Exercise 4: Full Name=====");
// Create a function that takes first and last name and returns full name:

function getFullName(firstName, lastName) {
  // Your code here
  return `${firstName} ${lastName}`;
}

console.log(`Your FullName is ${getFullName("Kyi", "Naing")}`);
//Exercise 5: Grade Letter
console.log("=====Exercise 5: Grade Letter=====");
// Create a function that converts a numeric grade to a letter (A-F):

function getGradeLetter(score) {
  // Your code here
  if (score <= 100 && score > 90) {
    return "Your grade is A";
  } else if (score <= 90 && score > 80) {
    return "Your grade is B";
  } else if (score <= 80 && score > 70) {
    return "Your grade is C";
  } else if (score <= 70 && score > 60) {
    return "Your grade is D";
  } else if (score <= 60 && score >= 0) {
    return "Your grade is F";
  } else {
    return "Your grade is Invalid";
  }
}

let score = -89;
console.log(`The score of ${score} is ${getGradeLetter(score)} `);

//Exercise 6: Password Validator
console.log("=====Exercise 6: Password Validator=====");
// Create a function that checks if a password is strong (at least 8 characters):

function isStrongPassword(password) {
  // Your code here
  if (password.length >= 8) {
    return `Your password ${password} is strong`;
  } else {
    return `Your password ${password} is not strong. Your need at least 8 characters`;
  }
}



const password = "0";

console.log(isStrongPassword(password));
