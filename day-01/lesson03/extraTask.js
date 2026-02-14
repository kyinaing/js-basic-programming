//Exercise 6 – BMI Classification
console.log("=============Exercise 6 - BMI Classification ==================");

const weightInKg = 82;
const heightInMeter = 1.7;

const bmiResult = weightInKg / (heightInMeter * heightInMeter);
const underWeight = bmiResult < 18.5;
const healthyWeight = bmiResult >= 18.5 && bmiResult <= 24.9;
const overWeight = bmiResult >= 25.0 && bmiResult <= 29.9;
const obesity = bmiResult >= 30.0;

console.log(`Your BMI is ${bmiResult}`);
console.log(`You are Underweight: ${underWeight}`);
console.log(`You are Normal weight: ${healthyWeight}`);
console.log(`You are Overweight: ${overWeight}`);
console.log(`You are Obestity: ${obesity}`);

//Exercise 7 – Next Multiple of 5
console.log("=============Exercise 7 - Next Multiple of 5=================");

const number = 3;
const nextNumber = number % 5 === 0 ? number : number + (5 - (number % 5));

console.log(`Original number: ${number}`);

console.log(`Next multiple of 5: ${nextNumber}`);

//Exercise 8 – Access Permission Logic
console.log(
  "=============Exercise 8 - Access Permission Logic================="
);

const loggedIn = true;
const freePass = true;
const user = "admin";

const accessSystem =
  (loggedIn && (user === "admin" || user === "premium")) || freePass;

console.log(`Can access system: ${accessSystem}`);

//Exercise 9 – Points System Updates
console.log("=============Exercise 9 - Points System Updates=================");

let points = 10;
const bonus = 5;
const multiply = 2;
const subtract = 3;
const divideBy = 2;

// points += bonus;
// points *= multiply;
// points -= subtract;
// points++;
// points /= divideBy
// points--;

// points = (((((points + bonus) * multiply) - subtract) + 1) / divideBy) - 1;
points = ((points + bonus) * multiply - subtract + 1) / divideBy - 1;
// points = points + bonus * multiply - subtract + 1 / divideBy - 1; this is wrong;

console.log(`Points: ${points}`);

//Exercise 10 – Online Store Checkout Logic (Hardest)
console.log(
  "=============Exercise 10 - Online Store Checkout Logic (Hardest)================="
);

let price = 100;
let quantity = 3;
let taxRate = 25.5;
let shippingFee = 5;
let isPremiumMember = true;
let discountRate = 5;

const subtotal = price * quantity;
const taxAmount = (taxRate / 100) * subtotal;
const totalBeforeDiscount = subtotal + taxAmount;

const freeShipping = isPremiumMember;
const shippingCost = freeShipping ? 0 : shippingFee;

const discountApplied = isPremiumMember;
const discountAmount = discountApplied ? (discountRate / 100) * totalBeforeDiscount : 0;

const finalTotal = totalBeforeDiscount + shippingCost - discountAmount;

console.log(`Subtotal (before tax): ${subtotal}€`);
console.log(`Tax: ${taxAmount}€`);
console.log(`Total before discount: ${totalBeforeDiscount}€`);
console.log(`Free Shipping: ${freeShipping}`);
console.log(`Shipping Cost: ${shippingCost}€`);
console.log(`Discount applied: ${discountApplied}`);
console.log(`Discount: ${discountAmount}€`);
console.log(`Final total: ${finalTotal}€`);
