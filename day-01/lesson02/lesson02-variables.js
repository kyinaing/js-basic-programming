let message = "Hello from Finland";

console.log(message);

let firstName = "John";
let lastName = "Doe";

let age = 25;
let temperature = -8;
price = 19.99;
let pi = 3.14159;

let isRaining = true;
let isWeekend = false;
let hasLicense = true;



console.log(`Hello there, ${firstName} ${lastName}`);
console.log(`Temperature is ${temperature} degrees Celsius and price is ${price} dollars and pi is ${pi}`);
console.log("Todays is raining: " + isRaining +" and is weekend: " + isWeekend + " and has license: " + hasLicense);

console.log("============================================================================================================");

isRaining = false;
isWeekend = true;
hasLicense = false;

console.log("Todays is raining: " + isRaining +" and is weekend: " + isWeekend + " and has license: " + hasLicense);

console.log("============================================================================================================");

const changable = false;
const number = 10;

console.log("The type of variable constrant is changable: "+ changable );
console.log(`The number is ${number}`);

// changable = true;
// number += 1;

console.log("============================================================================================================");

const newArray = [1, 2, 3, 4, 5];

console.log(newArray);

newArray.push(6);
newArray[0] = 100;

console.log(newArray);

console.log("============================================================================================================");

const newObject = {
    name: "John",
    age: 25,
    city: "New York"
};
console.log(newObject);

newObject.name = "Jane";
console.log(newObject);

console.log("============================================================================================================");

//Exercise 1: About You
let myName = "Kyi Naing";
let myAge = 36;
let likePizza = true;

console.log(`My name is ${myName} and I am ${myAge} years old and I like pizza: ${likePizza}`);

console.log("============================================================================================================");

//Exercise 2: Simple Math
const firstNumber = 10;
const secondNumber = 20;
const sum = firstNumber + secondNumber;

console.log(`The sum of two numbers is ${sum}`);

console.log("============================================================================================================");

//"Exercise 3: Update a Variable"

let score = 0;

for (let i = 0; i < 10; i++) {
    score += 1;
    console.log(`The score is ${score}`);
}



