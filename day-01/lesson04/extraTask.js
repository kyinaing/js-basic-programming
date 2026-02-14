//Exercise 7 — Free Shipping Decision
console.log("=====Exercise 7 — Free Shipping Decision=====");
const total = 60;
const isPremium = false;

const freeShipping = total >= 50 || isPremium;

console.log(`Total: ${total}`);
console.log(`Free Shipping: ${freeShipping}`);
console.log("\n");
//Exercise 8 — Login Result With Lock Rule
console.log("=====Exercise 8 — Login Result With Lock Rule=====");
const USERNAME = "admin";
const PASSWORD = "1234";
const failedAttempts = 4;
let logginStatus = "";

let logginUsername = "admin";
let logginPasssword = "1234";

if (failedAttempts >= 3) {
  logginStatus = "ACCOUNT LOCKED!!!";
} else if (logginUsername === USERNAME && logginPasssword === PASSWORD) {
  logginStatus = "ACCESS GRANTED!!!";
} else {
  logginStatus = "ACCESS DENIED!!!";
}

console.log(logginStatus);
console.log("\n");
//Exercise 9 — Traffic Light Using switch (with default)
console.log("=====Exercise 9 — Traffic Light Using switch (with default)=====");

const lightStatus = "yellow";

switch (lightStatus) {
  case "red":
    console.log("STOP!!!");
    break;
  case "yellow":
    console.log("SLOW DOWN!!!");
    break;
  case "green":
    console.log("GO!!!");
    break;
  default:
    console.log("INVALID LIGHT!!!");
}
console.log("\n");

//Exercise 10 — Ticket Price With Nested Conditions
console.log("=====Exercise 10 — Ticket Price With Nested Conditions=====");

const age = 19;
const isWeekend = false;
const hasStudentCard = true;

let basePrice = age < 5 ? 0 : age <= 17 ? 10 : age <= 64 ? 20 : 15;

let REASON = "Normal ticket";
let FINAL_PRICE = basePrice;

// if (hasStudentCard && (age >= 18 && age <= 25)) {
//     FINAL_PRICE -= 5;
//     REASON = "Student discount applied";
//     if (isWeekend && basePrice != 0) {
//         FINAL_PRICE += 5;
//         REASON = "Student discount and weekend fee applied";
//     }
// } else if (isWeekend && basePrice != 0) {
//     FINAL_PRICE += 5;
//     REASON = "Weekend fee applied";
// } else if (basePrice === 0) {
//     REASON = "Free ticket"
// }

// option 2
if (basePrice === 0) {
  REASON = "Free ticket";
} else {
  // Check for student discount
  const hasStudentDiscount = hasStudentCard && age >= 18 && age <= 25;
  if (hasStudentDiscount) {
    FINAL_PRICE -= 5;
    REASON = "Student discount applied";
  }
  if (isWeekend) {
    FINAL_PRICE += 5;
    if (hasStudentDiscount) {
      REASON = "Student discount and weekend fee applied";
    } else {
      REASON = "Weekend fee applied";
    }
  }
}

console.log(`Age: ${age}`);
console.log(`Base Price: ${basePrice}`);
console.log(`Final Price: ${FINAL_PRICE}`);
console.log(`Reason: ${REASON}`);

console.log("\n");

//Exercise 11 — Number Classification (Hardest)
console.log("=====Exercise 11 — Number Classification (Hardest)");

const num = 554;

let sign;
let parity;
let fizzBuzz;

if (num === 0) {
  sign = "Zero";
} else if (num > 0) {
  sign = "Positive";
} else {
  sign = "Negative";
}

parity = num % 2 === 0 ? "Even" : "Odd";

if (num % 3 === 0 && num % 5 === 0) {
  fizzBuzz = "FizzBuzz";
} else if (num % 3 === 0) {
  fizzBuzz = "Fizz";
} else if (num % 5 === 0) {
  fizzBuzz = "Buzz";
} else {
  fizzBuzz = "None";
}

console.log(`Number: ${num}`);
console.log(`Sign: ${sign}`);
console.log(`Parity: ${parity}`);
console.log(`FizzBuzz: ${fizzBuzz}`);
