// Part 5: The find() Method
// find() returns the first element that passes a test.

const numbers = [5, 12, 8, 130, 44];

// Find first number > 10
const found = numbers.find(num => num > 10);
console.log(found);  // 12

// Find first number > 200
const notFound = numbers.find(num => num > 200);
console.log(notFound);  // undefined

// Find user by ID
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

const user = users.find(user => user.id === 2);
console.log(user);  // { id: 2, name: "Bob" }

// Part 6: The findIndex() Method
// findIndex() returns the index of the first element that passes a test.



const index = numbers.findIndex(num => num > 10);
console.log(index);  // 1 (found at position 1)

const notFoundIndex = numbers.findIndex(num => num > 200);
console.log(notFoundIndex);  // -1 (not found)

// Remove item from array by ID


const indexToRemove = users.findIndex(user => user.id === 2);
if (indexToRemove !== -1) {
  users.splice(indexToRemove, 1);
}

console.log(users);  // Alice and Charlie remain

// Part 7: The some() Method
// some() checks if at least one element passes a test.

const numbers3 = [1, 3, 5, 7, 8];

// Are any numbers even?
const hasEven = numbers3.some(num => num % 2 === 0);
console.log(hasEven);  // true (8 is even)

// Are any numbers negative?
const hasNegative = numbers.some(num => num < 0);
console.log(hasNegative);  // false

// Check if any user is admin

const users2 = [
  { name: "Alice", isAdmin: false },
  { name: "Bob", isAdmin: true },
  { name: "Charlie", isAdmin: false }
];

const hasAdmin = users2.some(user => user.isAdmin);
console.log(hasAdmin);  // true

//Part 8: The every() Method
//every() checks if all elements pass a test.

const numbers4 = [2, 4, 6, 8, 10];

// Are all numbers even?
const allEven = numbers4.every(num => num % 2 === 0);
console.log(allEven);  // true

const numbers5 = [2, 4, 5, 8];
const allEven2 = numbers5.every(num => num % 2 === 0);
console.log(allEven2);  // false (5 is odd)

// Check if all users are adults

const users3 = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35 }
];

const allAdults = users3.every(user => user.age >= 18);
console.log(allAdults);  // true


//Part 9: Method Chaining
//You can chain array methods together:

const numbers6 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Get even numbers, double them, then sum them
const result1 = numbers6
  .filter(num => num % 2 === 0)  // [2, 4, 6, 8, 10]
  .map(num => num * 2)           // [4, 8, 12, 16, 20]
  .reduce((sum, num) => sum + num, 0);  // 60

console.log(result1);  // 60

//Real-World Example
const products = [
    { name: "Laptop", price: 999, category: "electronics", inStock: true },
    { name: "Mouse", price: 25, category: "electronics", inStock: true },
    { name: "Desk", price: 200, category: "furniture", inStock: false },
    { name: "Chair", price: 150, category: "furniture", inStock: true },
    { name: "Keyboard", price: 75, category: "electronics", inStock: true }
  ];
  
  // Get names of in-stock electronics under $100
//   const affordableElectronics = products
//     .filter(p => p.category === "electronics")
//     .filter(p => p.inStock)
//     .filter(p => p.price < 100)
//     .map(p => p.name);

const affordableElectronics = products
    .filter(p => p.category === "electronics" && p.inStock && p.price < 100).map(p => p.name);
    
  
  console.log(affordableElectronics);  // ["Mouse", "Keyboard"]
  
  // Calculate total value of in-stock items
  const totalValue = products
    .filter(p => p.inStock)
    .reduce((sum, p) => sum + p.price, 0);
  
  console.log(`Total value: $${totalValue}`);  // Total value: $1249

//Part 10: Comparison with Traditional Loops
//Using Loops (Old Way)

const numbers7 = [1, 2, 3, 4, 5];

// Double even numbers
const result2 = [];
for (const num of numbers7) {
  if (num % 2 === 0) {
    result.push(num * 2);
  }
}
console.log(result2);  // [4, 8]

//Using Array Methods (Modern Way)
const numbers8 = [1, 2, 3, 4, 5];

const result3 = numbers
  .filter(num => num % 2 === 0)
  .map(num => num * 2);

console.log(result3);  // [4, 8]