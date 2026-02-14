const a = 10;
const b = 3;

// Addition
const sum = a + b;
console.log(`${a} + ${b} = ${sum}`);

// Subtraction
const difference = a - b;
console.log(`${a} - ${b} = ${difference}`);

// Multiplication
const product = a * b;
console.log(`${a} * ${b} = ${product}`);

// Division
const quotient = a / b;
console.log(`${a} / ${b} = ${quotient}`);

// Modulus (Remainder)
const remainder = a % b;
console.log(`${a} % ${b} = ${remainder}`);

// Part 2: String Concatenation
const firstName = "John";
const lastName = "Doe";

const fullName = firstName + " " + lastName;
console.log(fullName);

// You can mix strings and number

const age = 30;
const message = "I am " + age + " years old";
console.log(message);

// Better way: Use template literals
const age2 = 36;
const message2 = `I am ${age2} years old`;

console.log(message2)

// Part 3: Comparison Operators
const x = 10;
const y = 5;

// Equal to
console.log(x === y);

// Not equal to
console.log(x !== y);

// Greater than
console.log(x > y);

// Less than
console.log(x < y);

// Greater than or equal to
console.log(x >= y);

// Less than or equal to
console.log(x <= y);

// Part 4: Logical Operators
//AND Operator (&&)

const age3 = 25;
const hasLicense = true;

// Can they drive? Need to be 18+ AND have license
const canDrive = age >= 18 && hasLicense;
console.log(canDrive);

// Example with false result
const age4 = 16;
const canDrive2 = age4 >= 18 && hasLicense;
console.log(canDrive2);

// OR Operator (||)

const isWeekend = false;
const isHoliday = true;

// Can they sleep in? Weekend OR holiday
const canSleepIn = isWeekend || isHoliday;
console.log(canSleepIn);

// Example with false result
const isWeekend2 = false;
const isHoliday2 = false;
const canSleepIn2 = isWeekend2 || isHoliday2;
console.log(canSleepIn2);  // false (both are false)

//Truth table for OR:
//true || true = true
//true || false = true
//false || true = true
//false || false = false

// NOT Operator (!)
const isRaining = false;
const isSunny = !isRaining;
console.log(isSunny);  // true (NOT false = true)

const isLoggedIn = true;
const isLoggedOut = !isLoggedIn;
console.log(isLoggedOut);  // false (NOT true = false)

//Combining Logical Operators
const age5 = 20;
const hasTicket = true;
const hasID = true;

// Can enter concert? Must be 18+ AND (have ticket OR have ID)
const canEnter = age5 >= 18 && (hasTicket || hasID);
console.log(canEnter);  // true

//Note the parentheses: They control which operations happen first (like in math).

//Part 5: Assignment Operators

let score = 10;

// Regular way
score = score + 5;
console.log(score);  // 15

// Shortcut way
score += 5;  // Same as: score = score + 5
console.log(score);  // 20

// Other shortcuts
score -= 3;  // Subtract 3 (same as: score = score - 3)
console.log(score);  // 17

score = 2;  // Multiply by 2 (same as: score = score  2)
console.log(score);  // 34

score /= 2;  // Divide by 2 (same as: score = score / 2)
console.log(score);  // 17

//Increment and Decrement
let counter = 0;

counter++;  // Increment (add 1) - same as: counter = counter + 1
console.log(counter);  // 1

counter++;
console.log(counter);  // 2

counter--;  // Decrement (subtract 1) - same as: counter = counter - 1
console.log(counter);  // 1

//Part 6: Order of Operations

const result1 = 2 + 3 * 4;
console.log(result1);  // 14 (not 20! Multiplication happens first)

const result2 = (2 + 3) * 4;
console.log(result2);  // 20 (parentheses force addition first)


//Order (highest to lowest):
//() - Parentheses
//*, /, % - Multiplication, Division, Modulus
//+, - - Addition, Subtraction
//>, <, >=, <= - Comparisons
//===, !== - Equality
//&& - Logical AND
//|| - Logical OR
//Pro tip: When in doubt, use parentheses to make your intention clear!
