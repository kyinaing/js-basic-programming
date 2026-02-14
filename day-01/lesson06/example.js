//===== Example 1: Shopping Cart =====
const cart = [];

// Add items
cart.push("Laptop");
cart.push("Mouse");
cart.push("Keyboard");

console.log(`Cart has ${cart.length} items`);
console.log(cart);

// Remove last item
cart.pop();
console.log(`Cart now has ${cart.length} items`);

//===== Example 2: Grade Calculator =====
function calculateAverage(grades) {
    let sum = 0;
    for (const grade of grades) {
        sum += grade;
    }
    return sum / grades.length;
}

const myGrades = [85, 90, 78, 92, 88];
const average = calculateAverage(myGrades);
console.log(`Average grade: ${average}`);  // 86.6

//===== Example 3: Find Maximum =====
const findMax = (nums) => {
    let max = nums[0];
    for (let num of nums) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

const scores = [45, 78, 92, 65, 88];
console.log(`Highest score: ${findMax(scores)}`);  // 92

