/* What You'll Learn
Higher-order array methods
map() - transform each element
filter() - select elements
reduce() - combine elements
find() and findIndex()
some() and every()
Method chaining */

//Part 2: The map() Method--------------------------------------------
//map() creates a new array by transforming each element.

const numbers = [1, 2, 3, 4, 5];

// Transform each number by doubling it
const doubled = numbers.map((num) => num * 2);

console.log(doubled);  // [2, 4, 6, 8, 10]
console.log(numbers);  // [1, 2, 3, 4, 5] - original unchanged

//How map() Works
// What map does (simplified):
function map(array, transformFunction) {
    const result = [];
    for (const item of array) {
      result.push(transformFunction(item));
    }
    return result;
  }

//The Callback Function

// Arrow function (concise)
// const doubled = numbers.map(num => num * 2);

// // Full arrow function
// const doubled2 = numbers.map((num) => {
//   return num * 2;
// });

// // Traditional function
// const doubled3 = numbers.map(function(num) {
//   return num * 2;
// });

//map() with Index and Array------------------------------------
// Callback gets: (element, index, wholeArray)
const numbers2 = [10, 20, 30];
const result = numbers2.map((num, index, array) => {
    console.log(`Index ${index}: ${num} (Array length: ${array.length})`);
    return num * index;
  });
  
  console.log(result);  // [0, 20, 60]

//Practical Examples-----------------------------------------------
// Convert strings to uppercase
const names = ["alice", "bob", "charlie"];
const uppercased = names.map(name => name.toUpperCase());
console.log(uppercased);  // ["ALICE", "BOB", "CHARLIE"]

// Extract property from objects

const products = [
  { name: "Laptop", price: 999 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 75 }
];

const prices = products.map(product => product.price);
console.log(prices);  // [999, 25, 75]

// Add tax to prices
const pricesWithTax = prices.map(price => (price * 1.1).toFixed(2));
console.log(pricesWithTax);  // [1098.9, 27.5, 82.5]

// const findWithMap = products.find((product) => product.price > 500).map(product => product.name += " is expensive")
//TypeError: products.find(...).map is not a function at Object
const filterWithMap = products.filter((product) => product.price > 500).map(product => product.name += " is expensive")
console.log(filterWithMap)

