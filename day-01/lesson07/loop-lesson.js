//Basic for Loop
// Count from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Output:
// 1
// 2
// 3
// 4
// 5

//Understanding for Loop Syntax
for (initialization; condition; increment) {
  // Code to repeat
}

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//Counting by Different Amounts
// Count by 2s
for (let i = 0; i <= 10; i += 2) {
  console.log(i);
}
// Output: 0, 2, 4, 6, 8, 10

// Count by 5s
for (let i = 0; i <= 50; i += 5) {
  console.log(i);
}
// Output: 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50

//Part 2: Looping Through Arrays
const fruits = ["Apple", "Banana", "Orange", "Mango"];

for (let i = 0; i < fruits.length; i++) {
  console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}

// Output:
// Fruit 1: Apple
// Fruit 2: Banana
// Fruit 3: Orange
// Fruit 4: Mango

//Calculating Sum of Array

const numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log(`Total: ${sum}`); // Total: 150

//Part 3: The for...of Loop (Modern Way)
const colors = ["red", "green", "blue"];

// Old way (for loop)
for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
}

// New way (for...of)
for (const color of colors) {
  console.log(color);
}

// Both output:
// red
// green
// blue

//When to Use for...of

const scores = [85, 92, 78, 90, 88];

// ✅ Use for...of when you just need the values
let total = 0;
for (const score of scores) {
  total += score;
}
console.log(`Average: ${total / scores.length}`);

// ✅ Use regular for when you need the index
for (let i = 0; i < scores.length; i++) {
  console.log(`Score ${i + 1}: ${scores[i]}`);
}

//Part 4: The while Loop
let count = 1;

while (count <= 5) {
  console.log(count);
  count++;
}

// Output: 1, 2, 3, 4, 5

//When to Use while vs for
// ✅ Use for when you know the number of iterations
for (let i = 0; i < 10; i++) {
  console.log(i);
}

// ✅ Use while when you don't know how many iterations
let userInput = "";
while (userInput !== "quit") {
  // Keep asking until user types "quit"
  // userInput = prompt("Enter command:");
}

//Practical while Loop Example
// Find the first power of 2 greater than 1000
let power = 1;
let exponent = 0;

while (power <= 1000) {
  exponent++;
  power = 2 ** exponent; // 2 to the power of exponent
}

console.log(`2^${exponent} = ${power}`); // 2^10 = 1024

//Part 5: The do...while Loop
//The do...while loop is like while, but it always runs at least once.
let count2 = 1;

do {
  console.log(count2);
  count2++;
} while (count2 <= 5);

// Output: 1, 2, 3, 4, 5

//Difference from while
// while: Check condition BEFORE running
let x = 10;
while (x < 5) {
  console.log(x); // Never runs because 10 < 5 is false
  x++;
}

// do...while: Check condition AFTER running
let y = 10;
do {
  console.log(y); // Runs once, prints 10
  y++;
} while (y < 5);

//When to Use do...while
//Use it when you want to ensure the code runs at least once:

let password;

do {
  // Ask for password (runs at least once)
  password = "user_input"; // In real code, you'd get actual input

  if (password.length < 8) {
    console.log("Password too short! Try again.");
  }
} while (password.length < 8);

console.log("Password accepted!");

//Part 6: The for...in Loop (For Objects)
const person = {
  name: "Alice",
  age: 30,
  city: "New York",
};

for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}

//Part 7: Loop Control - break and continue
//The break Statement
//break immediately exits the loop:

// Find the first number divisible by 7
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log(`First number divisible by 7: ${i}`);
    break; // Exit the loop
  }
}
// Output: First number divisible by 7: 7

//The continue Statement
//continue skips to the next iteration:

// Print odd numbers only
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; // Skip even numbers
  }
  console.log(i);
}
// Output: 1, 3, 5, 7, 9
//break vs continue

const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// With break: Stop completely at 5
console.log("With break:");
for (const num of numbers2) {
  if (num === 5) break;
  console.log(num);
}
// Output: 1, 2, 3, 4

// With continue: Skip 5, continue with rest
console.log("With continue:");
for (const num of numbers2) {
  if (num === 5) continue;
  console.log(num);
}
// Output: 1, 2, 3, 4, 6, 7, 8, 9, 10

//Part 8: Nested Loops
//You can put loops inside loops:

// Multiplication table
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      console.log(`${i} x ${j} = ${i * j}`);
    }
    console.log("---");
  }
  
  // Output:
  // 1 x 1 = 1
  // 1 x 2 = 2
  // 1 x 3 = 3
  // ---
  // 2 x 1 = 2
  // 2 x 2 = 4
  // 2 x 3 = 6
  // ---
  // 3 x 1 = 3
  // 3 x 2 = 6
  // 3 x 3 = 9
  // ---

  //2D Arrays (Matrix)
  const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];
  
  // Loop through each row
  for (let i = 0; i < matrix.length; i++) {
    // Loop through each column in that row
    for (let j = 0; j < matrix[i].length; j++) {
      console.log(`Position [${i}][${j}]: ${matrix[i][j]}`);
    }
  }