//Exercise 1: Age Categories
console.log("==========Exercise 1: Age Categories==========")
// Write a program that categorizes age:

// 0-12: "Child"
// 13-19: "Teenager"
// 20-59: "Adult"
// 60+: "Senior"

const age = 36;



if (age >= 0 && age <= 12) {
    console.log("You are Child");
} else if (age >= 13 && age <= 19) {
    console.log("You are Teenager")
} else if (age >=20 && age <= 59) {
    console.log("You are Adult")
} else if (age >=60) {
    console.log("You are Senior")
}
 else {
    console.log("ERROR")
}

console.log("\n")
//Exercise 2: Login System
console.log("==========Exercise 2: Login System==========")
//Check if username is "admin" AND password is "1234". Print "Access granted" or "Access denied".
const username = "admin";
const password = "1234";

if (username === "admin" && password === "1234") {
    console.log("ACCESS GRANTED!!!")
} else {
    console.log("ACCESS DENIED!!!")
}

console.log("\n")

//Exercise 3: Grade Calculator
console.log("==========Exercise 3: Grade Calculator==========")
// Take a score (0-100) and print the letter grade (A, B, C, D, F).

const score = 99;

if (score > 90) {
    console.log("Your grade is A");
} else if (score > 80) {
    console.log("Your grade is B");
} else if (score > 70) {
    console.log("Your grade is C");
} else if (score > 60) {
    console.log("Your grade is D");
} else {
    console.log("Your grade is F");
}

console.log("\n")
//Exercise 4: BMI Calculator
console.log("==========Exercise 4: BMI Calculator==========")
// Calculate BMI: weight / (height * height)
// BMI < 18.5: "Underweight"
// BMI 18.5-24.9: "Normal"
// BMI 25-2 9.9: "Overweight"
// BMI >= 30: "Obese"

const weight = 82;
const height = 1.7;

const BMI = weight / (height * height);

if (BMI < 18.5) {
    console.log("Your BMI is Underweight.");
} else if (BMI >= 18.5 && BMI <= 24.9) {
    console.log("Your BMI is Normal Weight.");
} else if (BMI >= 25 && BMI <= 29.9) {
    console.log("Your BMI is Overweight.");
} else {
    console.log("Your BMI is OBESE.")
}
console.log("\n")
//Exercise 5: Ticket Pricing
console.log("==========Exercise 5: Ticket Pricing==========")
// Calculate ticket price:

// Age < 5: Free
// Age 5-17: $10
// Age 18-64: $20
// Age 65+: $15
// Add $5 if it's a weekend

const checkAge = 4;
const weekend = true;
let price = 0;


// if (checkAge < 5) {
//     console.log("FREE");
// } else if (checkAge >= 5 && checkAge <=17) {
//     if (weekend) {
//         console.log("The fees is 15€");
//     } else {
//         console.log("The fees is 10€");
//     }    
// } else if (checkAge >= 18 && checkAge <=64) {
//     if (weekend) {
//         console.log("The fees is 25€");
//     } else {
//         console.log("The fees is 20€");
//     }
// } else {
//     if (weekend) {
//         console.log("The fees is 25€");
//     } else {
//         console.log("The fees is 20€");
//     }
// }

if (checkAge < 5) {
    price = 0;
} else if (checkAge <= 17) {
    price = 10;
} else if (checkAge <= 64) {
    price = 20;
} else {
    price = 15;
}

if (weekend && price != 0) {
    price += 5;
}
console.log(`Your price is ${price}€`);
console.log("\n")
//Exercise 6: Month Name
console.log("==========Exercise 6: Month Name==========")
//Use a switch statement to convert month number (1-12) to name.
const month = 8;
switch (month) {
    case 1:
        console.log("JANUARY");
        break;
    case 2:
        console.log("FEBUARY");
        break;
    case 3:
        console.log("MARCH");
        break;
    case 4:
        console.log("APRIL");
        break;
    case 5:
        console.log("MAY");
        break;
    case 6:
        console.log("JUNE");
        break;
    case 7:
        console.log("JULY");
        break;
    case 8:
        console.log("AUGUST");
        break;
    case 9:
        console.log("SEPTEMBER");
        break;
    case 10:
        console.log("OCTOBER");
        break;
    case 11:
        console.log("NOVEMBER");
        break;
    case 12:
        console.log("DECEMBER");
        break;
    default:
        console.log("Invalid Month");
}

