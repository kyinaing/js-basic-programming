//Exercise 7 — Shopping List Basics (add, remove, count)
console.log("-----Exercise 7 — Shopping List Basics (add, remove, count)-----")
const shoppingLists = ["Milk", "Bread", "Eggs"]
shoppingLists.push("Coffee");
shoppingLists.unshift("Apples");
const removedItem = shoppingLists.pop();
console.log("Shopping list: " + shoppingLists)
console.log("Items count: " + shoppingLists.length)
console.log("Removed item: " + removedItem)
console.log("First item: " + shoppingLists[0])

//Exercise 8 — Fix a Wrong Value (index access + replace)
console.log("\n-----Exercise 8 — Fix a Wrong Value (index access + replace)-----")
const numbers = [10, 20, 999, 40, 50]
const after = [...numbers]
after[after.indexOf(999)] = 30;

console.log(`Before: ${numbers}`);
console.log(`After: ${after}`);
console.log(`Last Score: ${after[after.length - 1]}`)

//Exercise 9 — Remove an Item by Name (find + splice)
console.log("\n-----Exercise 9 — Remove an Item by Name (find + splice)-----")
const students = ["Amina", "Omar", "Li", "Sara", "Noah"]
let result = [];
if (students.includes("Li")) {
    // students.splice(students.indexOf("Li"), 1)
    result = students.filter(student => student !== "Li")
}

console.log(`Before: ${students}`)
console.log(`Li exists: ${students.includes("Li")}`)
console.log(`After: ${result}`)


//Exercise 10 — CSV Text ↔ Array (split + join)
console.log("\n-----Exercise 10 — CSV Text ↔ Array (split + join)-----")

const firstString = "red,blue,green,yellow"
const colorArray = firstString.split(",")
const secondString = colorArray.join(" | ")
console.log(`Original text: ${firstString}`)
console.log(`Colors array: ${colorArray}`)
console.log(`Joined text: ${secondString}`)



//Exercise Exercise 11 — Top 3 High Scores (sort + slice + loop) (Hardest)
console.log("\n-----Exercise 11 — Top 3 High Scores (sort + slice + loop) (Hardest)-----")
const highScore = [55, 120, 87, 120, 30, 99]
highScore.sort((a, b) => b - a);
const top3 = highScore.slice(0, 3);
const printEach = (array) => {
    for (let item of array) {
        console.log(`${array.indexOf(item) + 1}) ${item}`)
    } return "---End---"
};
console.log(`Sorted scores: ${highScore}`)
console.log(`Top 3: ${top3}`)
console.log(printEach(top3))