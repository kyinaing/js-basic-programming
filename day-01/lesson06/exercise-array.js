//=====Exercise 1: Sum of Array=====
console.log("=====Exercise 1: Sum of Array=====");
//Create a function that returns the sum of all numbers in an array.
const sum = (numbers) => {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
};

const numbers = [3, 5, 6, 7, 8, 9];
const total = sum(numbers);
console.log(`The numbers are ${numbers}`);
console.log(`Total is: ${total}`);

//===== Exercise 2: Remove Duplicates=====
console.log("===== Exercise 2: Remove Duplicates=====");
//Create a function that removes duplicate values from an array.
const removeDuplicate = (numList) => {
  let result = [];
  for (let num of numList) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }
  return result;
};

const numList = [1, 2, 3, 4, 2, 3, 5, 6, 3, 2, 7, 1, 8, 9];
const cleanList = removeDuplicate(numList);
console.log(`The before numbers are ${numList}`);
console.log(`The clean list is ${cleanList}`);

// console.log(numList.indexOf(4))

//=====Exercise 3: Find Element=====
console.log("=====Exercise 3: Find Element=====");
//Create a function that finds if a name exists in an array of names.
const findName = (name, names) => {
  lowerNames = names.map((v) => {
    return v.toLowerCase();
  });
  //   lowerName = name.toLowerCase();
  if (lowerNames.indexOf(name.toLowerCase()) != -1) {
    return name;
  } else {
    return false;
  }
};

const findElement = (searchWord, array) => {
  for (let word of array) {
    if (searchWord.toLowerCase() === word.toLowerCase()) {
      return true;
    };
  }
  return false;
}

const names = ["david", "JaMe", "ali","jame", "fasika", "Jame"];
const checkName = "jame";
// const result = findName(checkName, names);
const result = findElement(checkName, names);
console.log(`The Names list is ${names} and you find the name ${checkName}`);
console.log(`I can found the name: ${result} in your list`);

//=====Exercise 4: Reverse Without reverse()=====
console.log("=====Exercise 4: Reverse Without reverse()=====");
//Create a function that reverses an array without using the reverse() method.
const reverse = (numbersList) => {
  let result = [];
  for (let num of numbersList) {
    result.unshift(num);
  }
  return result;
};

const numbersList = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const reverseResult = reverse(numbersList);
console.log(`The before reverse is ${numbersList}`);
console.log(`The reverse Result is ${reverseResult}`);

//=====Exercise 5: Filter Even Numbers=====
console.log("=====Exercise 5: Filter Even Numbers=====");
const even = (allNumbers) => {
  let result = [];
  for (let num of allNumbers) {
    if (num % 2 === 0) {
      result.push(num);
    }
  }
  return result;
};

const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const evenNumber = even(allNumbers);
console.log(`Before filter the Even Number: ${allNumbers}`);
console.log(`The Only Even Number List is ${evenNumber}`);
console.log(evenNumber);

//=====Exercise 6: Todo List=====
console.log("=====Exercise 6: Todo List=====");
// Exercise 6: Todo List
// Create a simple todo list:

// Add tasks
// Remove tasks
// Show all tasks
// Count tasks
const addTask = (newTasks, existingTasks = []) => {
  const existing = Array.isArray(existingTasks) ? [...existingTasks] : [];
  const newItems = Array.isArray(newTasks) ? newTasks : [newTasks];
  for (let item of newItems) {
    if (!existing.includes(item)) {
      existing.push(item);
    }
  }
  return existing;
};

// const addTask = (existingTasks = [], newTasks) => {
//   // Handle the case where only one parameter is passed
//   if (newTasks === undefined) {
//     newTasks = existingTasks;
//     existingTasks = [];
//   }

//   const existing = Array.isArray(existingTasks) ? [...existingTasks] : [];
//   const newItems = Array.isArray(newTasks) ? newTasks : [newTasks];

//   for (let task of newItems) {
//     if (!existing.includes(task)) {
//       existing.push(task);
//     }
//   }
//   return existing;
// }

const removeTask = (removeTasks, tasks) => {
  const removeItems = Array.isArray(removeTasks) ? removeTasks : [removeTasks];
    return tasks.filter(task => !removeItems.includes(task));
};

// const printTasks = (tasks) => {
//   console.log("Your Final Task Lists is...");
//   for (let task of tasks) {
//     console.log(`☐ ${task}`);
//   }
// };

const printTasks = (tasks) => {
  console.log("\nYour Task List:");
  tasks.forEach(task => console.log(`☐ ${task}`))
  return "--- End of List ---";
}

const countTasks = (tasks) => {
  return `Your tasks total count is ${tasks.length}`
};

const taskLists = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
];

const addTaskLists = [
  "g", "h"
]

const removeTasks = "a";


const firstTaskLists = addTask(taskLists);
console.log(printTasks(firstTaskLists));

const finalRemovedTaskList = removeTask(removeTasks, firstTaskLists);
console.log(printTasks(finalRemovedTaskList));
const addTaskListsResult = addTask(addTaskLists, finalRemovedTaskList)
console.log(printTasks(addTaskListsResult));
console.log(countTasks(addTaskListsResult));

