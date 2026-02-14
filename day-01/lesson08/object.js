//Object Literal Syntax
const person2 = {
  name: "Alice",
  age: 30,
  city: "New York",
};

console.log(person2);
// Output: { name: 'Alice', age: 30, city: 'New York' }

//With Type Annotations
// const person: {
// name;
// age;
// city;
// } = {
// name: "Alice",
// age: 30,
// city: "New York"
// };

//Creating Multiple Objects with Same Structure
const alice = {
  name: "Alice",
  age: 30,
  city: "New York",
};

const bob = {
  name: "Bob",
  age: 25,
  city: "Los Angeles",
};

const charlie = {
  name: "Charlie",
  age: 35,
  city: "Chicago",
};

//Dot Notation (Most Common)

const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2022,
};

console.log(car.brand); // Toyota
console.log(car.model); // Camry
console.log(car.year); // 2022

//Bracket Notation
const car2 = {
  brand: "Toyota",
  model: "Camry",
  year: 2022,
};

console.log(car2["brand"]); // Toyota
console.log(car2["model"]); // Camry
console.log(car2["year"]); // 2022

//When to Use Bracket Notation
// 1. When property name has spaces or special characters
const obj = {
  "first name": "Alice",
  "user-id": 123,
};

console.log(obj["first name"]); // Alice
// obj.first name  // ❌ Syntax error

// 2. When property name is in a variable
const propertyName = "brand";
console.log(car[propertyName]); // Toyota

// 3. When property name is dynamic
const key = "age";
const person = { name: "Bob", age: 25 };
console.log(person[key]); // 25

//Changing Property Values
const user = {
  name: "Alice",
  age: 30,
  isActive: true,
};

console.log(user.age); // 30

// Change a property
user.age = 31;
console.log(user.age); // 31

user.isActive = false;
console.log(user.isActive); // false

//Adding New Properties

const person3 = {
  name: "Bob",
};

console.log(person3); // { name: 'Bob' }

// Add new property
person.age = 25;
person.city = "Boston";

console.log(person); // { name: 'Bob', age: 25, city: 'Boston' }

//Deleting Properties
const user = {
  name: "Charlie",
  age: 28,
  tempData: "temporary",
};

console.log(user); // { name: 'Charlie', age: 28, tempData: 'temporary' }

delete user.tempData;

console.log(user); // { name: 'Charlie', age: 28 }

//Part 5: Object Methods
const calculator = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
};

console.log(calculator.add(5, 3)); // 8
console.log(calculator.subtract(10, 4)); // 6

//Shorthand Method Syntax
const calculator2 = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
};

console.log(calculator.add(5, 3)); // 8

//Using 'this' Keyword
