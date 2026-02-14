//Exercise 7 — BMI as a Function
console.log("=====Exercise 7 — BMI as a Function=====");
// "Underweight" if BMI < 18.5
// "Normal" if BMI is 18.5 to 24.9
// "Overweight" if BMI ≥ 25

function bmiCalculator(weight, height) {
  return weight / (height * height);
}

function bmiCatagory(bmi) {
  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    return "Normal Weight";
  } else if (bmi >= 25 && bmi <= 29.9) {
    return "Overweight.";
  } else {
    return "OBESE";
  }
}

console.log(`Your BMI is: ${bmiCalculator(82, 1.7)}`);
console.log(`Your BMI Catagory is: ${bmiCatagory(bmiCalculator(82, 1.7))}`);

//Exercise 8 — Access Permission as a Function
console.log("=====Exercise 8 — Access Permission as a Function=====");

function canAccess(isLoggedIn, isAdmin, isPremium, hasFreePass) {
  return (isLoggedIn && (isAdmin || isPremium)) || hasFreePass;
}

console.log(`Can Access System: ${canAccess(true, true, true, false)}`);

//Exercise 9 — Grade Evaluation as a Function
console.log("=====Exercise 9 — Grade Evaluation as a Function=====");
// The function must return a text value based on the score:

// If score is 90 or higher → "Excellent"
// If score is 70–89 → "Good"
// If score is 50–69 → "Pass"
// If score is below 50 → "Fail"
// If the score is outside 0–100, return:
function getGradeEvaluation(score) {
  // Your code here
  if (score <= 100 && score >= 90) {
    return "Excellent";
  } else if (score <= 89 && score >= 70) {
    return "Good";
  } else if (score <= 69 && score >= 50) {
    return "Pass";
  } else if (score <= 49 && score >= 0) {
    return "Fail";
  } else {
    return "Invalid score";
  }
}

const score = 50;

console.log(`Score: ${score}`);
console.log(`Result: ${getGradeEvaluation(score)}`);

//Exercise 10 — Points Updates Using Functions (harder)
console.log("=====Exercise 10 — Points Updates Using Functions (harder)=====");

const addBonus = (points, bonus) => points + bonus;
const doublePoints = (points) => points * 2;
const applyPenalty = (points, penalty) => points - penalty;
const addOne = (points) => points + 1;
const halfPoints = (points) => points / 2;
const removeOne = (points) => points - 1;

let points = 0;
console.log(`Points: ${points}`)
points = addBonus(points, 3)
console.log(`Add Bonus Point: ${points}`);
points = doublePoints(points)
console.log(`Double Points: ${points}`);
points = applyPenalty(points, 5)
console.log(`Apply Penalty: ${points}`);
points = addOne(points)
console.log(`Add One to Points: ${points}`);
points = halfPoints(points)
console.log(`Half Points: ${points}`);
points = removeOne(points)
console.log(`Remove one from Points: ${points}`);


//Exercise 11 — Checkout Calculator with Multiple Functions (hardest)
console.log("=====Exercise 11 — Checkout Calculator with Multiple Functions (hardest)=====");

const calculateSubtotal = (price, quantity) => price * quantity;
const calculateTax = (subtotal, taxRate) => (taxRate / 100) * subtotal;
const beforeDiscount = (subtotal, taxAmount) => subtotal + taxAmount
const isFreeShipping = (totalBeforeDiscount, isPremiumMember) => totalBeforeDiscount >= 50 || isPremiumMember;
const isDiscountApplied = (quantity, totalBeforeDiscount) => quantity >= 3 && totalBeforeDiscount >= 40;
const discountAmount = (totalBeforeDiscount, isDiscountApplied, discountRate) => {
    if (isDiscountApplied) {
        return (discountRate / 100) * totalBeforeDiscount;
    } else {
        return 0;
    }
}
const calculateFinalTotal = (totalBeforeDiscount, totalDiscountAmount, shippingCost) => totalBeforeDiscount + shippingCost - totalDiscountAmount;


const price = 100;
const quantity = 3;
const taxRate = 25.5;
const shippingFee = 5;
const discountRate = 5;
const isPremiumMember = true;

const subtotal = calculateSubtotal(price, quantity);
const taxAmount = calculateTax(subtotal, taxRate);
const totalBeforeDiscount = beforeDiscount(subtotal, taxAmount);
const isFreeShippingApplied = isFreeShipping(totalBeforeDiscount, isPremiumMember);
const shippingCost = isFreeShippingApplied ? 0 : shippingFee;
const discountApplied = isDiscountApplied(quantity, totalBeforeDiscount);
const totalDiscountAmount = discountAmount(totalBeforeDiscount, discountApplied, discountRate);
const finalTotal = calculateFinalTotal(totalBeforeDiscount, totalDiscountAmount, shippingCost);

console.log(`Subtotal: ${subtotal}`)
console.log(`Tax: ${taxAmount}`)
console.log(`Total before discount: ${totalBeforeDiscount}`)
console.log(`Free shipping: ${isFreeShippingApplied}`)
console.log(`Discount applied: ${discountApplied}`)
console.log(`Discount Amount: ${totalDiscountAmount}`)
console.log(`Final total: ${finalTotal}`)

