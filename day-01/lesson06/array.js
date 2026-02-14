//Part 4: Modifying Arrays
//Changing Elements
const scores2 = [85, 90, 78];

console.log(scores2); // [85, 90, 78]

// Change the second element (index 1)
scores2[1] = 95;

console.log(scores2); // [85, 95, 78]

//Adding Elements
const colors = ["red", "blue"];

// push() - Add to the end
colors.push("green");
console.log(colors); // ["red", "blue", "green"]

colors.push("yellow");
console.log(colors); // ["red", "blue", "green", "yellow"]

// unshift() - Add to the beginning
colors.unshift("purple");
console.log(colors); // ["purple", "red", "blue", "green", "yellow"]

//Removing Elements
const numbers3 = [1, 2, 3, 4, 5];

// pop() - Remove from the end
// const lastNumber | undefined = numbers3.pop();
const lastNumber = numbers3.pop();
console.log(lastNumber); // 5
console.log(numbers3); // [1, 2, 3, 4]

// shift() - Remove from the beginning
// const firstNumber | undefined = numbers.shift();
const firstNumber = numbers3.shift();
console.log(firstNumber); // 1
console.log(numbers3); // [2, 3, 4]

//Removing by Index
const fruits2 = ["Apple", "Banana", "Orange", "Mango"];

// splice(startIndex, deleteCount)
fruits2.splice(1, 1); // Remove 1 element at index 1
console.log(fruits2); // ["Apple", "Orange", "Mango"]

// Remove multiple elements
const numbers4 = [1, 2, 3, 4, 5];
numbers4.splice(1, 3); // Remove 3 elements starting at index 1
console.log(numbers4); // [1, 5]

//Inserting Elements
const letters = ["A", "B", "E"];

// splice(index, 0, newElements...) - 0 means don't delete anything
letters.splice(2, 0, "C", "D");
console.log(letters); // ["A", "B", "C", "D", "E"]

//Part 5: Array Methods

//Finding Elements
const numbers = [10, 20, 30, 40, 50];

// indexOf() - Find the index of an element
const index = numbers.indexOf(30);
console.log(index); // 2

// If element doesn't exist, returns -1
const notFound = numbers.indexOf(100);
console.log(notFound); // -1

// includes() - Check if element exists
console.log(numbers.includes(30)); // true
console.log(numbers.includes(100)); // false

//Joining and Splitting
// join() - Convert array to string
const words = ["Hello", "World", "from", "JavaScript"];
const sentence = words.join(" ");
console.log(sentence); //Hello World from JavaScript

const numbers2 = [1, 2, 3, 4];
const csv = numbers2.join(",");
console.log(csv); //1,2,3,4

// split() - Convert string to array
const text = "Apple,Banana,Orange";
const fruits = text.split(",");
console.log(fruits); // ["Apple", "Banana", "Orange"]

//Reversing and Sorting
// reverse() - Reverse the array (modifies original!)
const numbers5 = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers5); // [5, 4, 3, 2, 1]

// sort() - Sort the array (modifies original!)
const names = ["Charlie", "Alice", "Bob"];
names.sort();
// names.sort((a,b) => a - b); not working
console.log(names); // ["Alice", "Bob", "Charlie"]

const scores = [100, 50, 75, 25];
scores.sort();
console.log(scores);
// scores.sort((a,b) => a - b);
// console.log(scores);
// scores.sort((b, a) => a - b);
// console.log(scores)
scores.sort((a, b) => b - a);
console.log(scores);

//Slicing Arrays
const fruits3 = ["Apple", "Banana", "Orange", "Mango", "Grape"];

// slice(start, end) - Get a portion (doesn't modify original)
const someFruits = fruits3.slice(1, 3);
console.log(someFruits); // ["Banana", "Orange"]
console.log(fruits3); // Original unchanged

// slice(start) - From start to end
const lastTwo = fruits.slice(3);
console.log(lastTwo); // ["Mango", "Grape"]

//Concatenating Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// concat() - Combine arrays
const combined = arr1.concat(arr2);
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Spread operator (modern way)

const combined2 = [...arr1, ...arr2];
console.log(combined2);

//Part 6: Looping Through Arrays
//For Loop (Traditional)

const numbers6 = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers6.length; i++) {
  console.log(`Index ${i}: ${numbers6[i]}`);
}
// Output:
// Index 0: 10
// Index 1: 20
// Index 2: 30
// Index 3: 40
// Index 4: 50

//For...of Loop (Modern)

for (let i of numbers6) {
  console.log(`Index ${numbers6.indexOf(i)}: ${i}`);
}

const fruits4 = ["Apple", "Banana", "Orange"];

for (let i of fruits4) {
  console.log(i);
}

//forEach Method
const names2 = ["Alice", "Bob", "Charlie"];
names2.forEach((name, index) => {
  console.log(`${index}: ${name}`);
});

names2.forEach();

//Spread
const num1 = [1, 2, 3, 4, 5, 6, 7];

// const [first,second,third,fourth,fifth] = [...num1];
const [first,second,third,fourth,fifth] = num1;

console.log(`First is ${first}`)
console.log(`Second is ${second}`)
console.log(`Third is ${third}`)
console.log(`Fourth is ${fourth}`)
console.log(`Fifth is ${fifth}`)


const num2 = [...num1]
console.log(`Num1 is Array: ${Array.isArray(num1)}`)
console.log(`Num1 datatype is ${typeof(num1)} and num 1 is ${num1}`);
console.log(`Num2 is Array: ${Array.isArray(num2)}`)
console.log(`Num2 datatype is ${typeof(num2)} and num 2 is ${num2}`);