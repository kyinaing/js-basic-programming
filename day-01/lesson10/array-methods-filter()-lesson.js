// Part 3: The filter() Method
// filter() creates a new array with only elements that pass a test.

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Keep only even numbers
const evens = numbers.filter((num) => num % 2 === 0);

console.log(evens); // [2, 4, 6, 8, 10]

//How filter() Works----------------------------
// What filter does (simplified):
function filter(array, testFunction) {
  const result = [];
  for (const item of array) {
    if (testFunction(item)) {
      // If test passes
      result.push(item); // Include in result
    }
  }
  return result;
}

//Practical Examples
// Filter numbers greater than 5
const numbers1 = [3, 8, 1, 9, 2, 7];
const bigNumbers = numbers1.filter((num) => num > 5);
console.log(bigNumbers); // [8, 9, 7]

// Filter strings by length
const words = ["cat", "elephant", "dog", "butterfly"];
const longWords = words.filter((word) => word.length > 5);
console.log(longWords); // ["elephant", "butterfly"]

// Filter objects by condition

const users = [
  { name: "Alice", age: 30, isActive: true },
  { name: "Bob", age: 17, isActive: false },
  { name: "Charlie", age: 25, isActive: true },
];

// Get only active adult users
const activeAdults = users.filter((user) => user.age >= 18 && user.isActive);
const activeAdultsName = users.filter((user) => user.age >= 18 && user.isActive).map(adultName => adultName.name);
console.log(activeAdults);
console.log(activeAdultsName);
// [{ name: "Alice", age: 30, isActive: true },
//  { name: "Charlie", age: 25, isActive: true }]
