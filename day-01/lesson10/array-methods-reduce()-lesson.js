// Part 4: The reduce() Method
// reduce() reduces an array to a single value by combining elements.

//Basic Example - Sum
const numbers = [1, 2, 3, 4, 5];

// Add all numbers together
const sum = numbers.reduce((accumulator, current) => {
  return accumulator + current;
}, 0); // 0 is the initial value

console.log(sum); // 15

//Understanding reduce()
// How reduce works step-by-step:

// Initial value: 0
// Step 1: accumulator=0,  current=1  → return 0+1  = 1
// Step 2: accumulator=1,  current=2  → return 1+2  = 3
// Step 3: accumulator=3,  current=3  → return 3+3  = 6
// Step 4: accumulator=6,  current=4  → return 6+4  = 10
// Step 5: accumulator=10, current=5  → return 10+5 = 15
// Result: 15

//Reduce Syntax
array.reduce((accumulator, currentValue, index, array) => {
  // Return the new accumulator value
}, initialValue);

// accumulator: The result so far
// currentValue: Current element being processed
// initialValue: Starting value for accumulator

//Practical Examples

// Find maximum number
const findNumbers = [45, 23, 78, 12, 99, 34];
const max = findNumbers.reduce((max, current) => {
  return current > max ? current : max;
}, numbers[0]);
console.log(max);  // 99

// Count occurrences
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count);  // { apple: 3, banana: 2, orange: 1 }

// Calculate total price

const cart = [
  { name: "Laptop", price: 999, quantity: 1 },
  { name: "Mouse", price: 25, quantity: 2 },
  { name: "Keyboard", price: 75, quantity: 1 }
];

const total = cart.reduce((sum, item) => {
  return sum + (item.price * item.quantity);
}, 0);

console.log(`Total: $${total}`);  // Total: $1124

// Flatten array of arrays
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = nested.reduce((acc, current) => {
  return acc.concat(current);
}, []);

console.log(flat);  // [1, 2, 3, 4, 5, 6]