//Practice Question 1: Variables and Data Types
let score = "100";
let bonus = 25;
let finalScore = score + bonus; // String 10025
let doubled = score * 2; //number 200
let bool = false;
console.log(typeof(score + bool), (score + bool)) // string + bool = string 100flase
console.log(typeof(bool + bool), (bool + bool)) // if false = 0 and true = 1 number
console.log(typeof(finalScore), finalScore) // string + number = string
console.log(typeof(doubled), doubled) // string * number = number
console.log(typeof(bool + 1000), (bool + 1000)) // bool * number or bool + number = number
console.log(typeof(bonus - score), (bonus - score)) // string - number = number

//Practice Question 2: Comparison and Logic
// Expression A
let a = 0 === false

// Expression B
let b = 0 == false

// Expression C
let c = null == undefined

// Expression D
let d = "11" < "12"

let e = "a" > "B"

const name1 = null;
let result = name1 || "default"

console.log(result)

console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(e)

// Practice Question 3: Conditional Thinking
const orderTotal = 1;
const isPremium = false;
let shippingCost;

// Condition from less to more and isPremium is later is not good
if (orderTotal <= 20) {
  shippingCost = 5
} else if (orderTotal <= 50) {
  shippingCost = 3
} else if (orderTotal < 100) {
  shippingCost = 2
} else if (isPremium) {
  shippingCost = 0
} else {
  shippingCost = 0
}

// first check the isPremium is less work
if (isPremium || orderTotal >= 100) {
  shippingCost = 0
} else if (orderTotal >= 50) {
  shippingCost = 2
} else if (orderTotal >= 20) {
  shippingCost = 3
} else {
  shippingCost = 5
}

console.log(shippingCost)

//Practice Question 4: Functions - Understanding Scope
let message = "Hello";

function greet(name) {
  let message = "Hi";
  return message + ", " + name + "!";
}

function shout(name) {
  return message + ", " + name.toUpperCase() + "!"; // only call the variable from global scope not from Function scope
}

console.log(greet("Anna")); // Hi, Anna!
console.log(shout("Anna")); // Hello, ANNA!
console.log(message); // Hello

//Practice Question 5: Arrays - Choosing the Right Method
const students = [
  { name: "Matti", grade: 85, passed: true },
  { name: "Anna", grade: 92, passed: true },
  { name: "Pekka", grade: 58, passed: false },
  { name: "Maria", grade: 78, passed: true }
];

// For each task, explain which array method(s) you would use and describe your approach:

// A: Get a list of all student names

const getAllStudentsNames = (students) => {
  return students.map(student => student.name)
}

const allStudentsName = getAllStudentsNames(students);

console.log(allStudentsName)

// B: Find all students who passed with a grade above 80
const getAllPassedStudents = students.filter(student => student.passed && student.grade > 60)
console.log(getAllPassedStudents)

// C: Calculate the average grade of all students
const getAllAverageGrade = students.reduce((acc, student) => {
  const totalGrade = acc + student.grade
  const average = totalGrade / students.length
  return average;
}, 0)

console.log(getAllAverageGrade)

//Practice Question 6: Loop Selection
// Which type of loop would you choose for each scenario? Explain why.

// Scenario A: Count down from 10 to 1, then print "Liftoff!"
for (let i = 10; i > 0; i--) {
  console.log(`${i}) Liftoff!`);
}

// Scenario B: Process items in a queue until the queue is empty
const queue = [1,2,3,4,5,6,7,8,9]
let position = 1;
while (queue.length > 0) {
  console.log(`Now serving the number: ${position}`)
  queue.shift(queue[position])
  position++
}

// Scenario C: Double every number in an array
const arrayNumber = [1, 2, 3, 4, 5, 6, 7, 8];
const doubleArray = arrayNumber.map((number) => number * 2);
// Scenario D: Search through users to find one with a specific email, then stop
const userData = [
  { id: 1, name: "Kyi Naing Htet", email: "kyi@email.com" },
  { id: 2, name: "Anna Korhonen", email: "anna@email.com" },
  { id: 3, name: "John Smith", email: "john@email.com" },
  { id: 4, name: "Anna", email: "anna@email.com" },
];

const email = "anna@email.com";

for (let data of userData) {
  if (data.email === email) {
    console.log(data);
    // break;
  }
}

//Practice Question 7: Objects - Reading Complex Data

const school = {
  name: "Helsinki High",
  classes: [
    {
      id: "A1",
      // teacher: { name: "Ms. Smith", subject: "Math" },
      students: ["Matti", "Anna", "Pekka"]
    },
    {
      id: "B2",
      teacher: { name: "Mr. Jones", subject: "English" },
      students: ["Maria", "Ville"]
    }
  ],
  address: {
    street: "Koulukatu 1",
    city: "Helsinki"
  }
};

// // Part A: How would you access the street address?
console.log(school.address.street)

// // Part B: How would you access the first student in class A1?
console.log(school.classes[0].students[0])

// // Part C: A class might not have a teacher assigned yet. How would you safely access the teacher's name without causing an error?
console.log(school.classes[0].teacher?.name)
console.log(school.classes[0].teacher && school.classes[0].teacher.name)

//Practice Question 8: Data Transformation Approach

const events = [
  { id: 1, name: "Concert", date: "2024-03-15", tickets: 150, category: "music" },
  { id: 2, name: "Workshop", date: "2024-02-20", tickets: 25, category: "education" },
  { id: 3, name: "Festival", date: "2024-04-01", tickets: 500, category: "music" },
  { id: 4, name: "Seminar", date: "2024-03-10", tickets: 0, category: "education" }
];

// // Task: Create a list showing:

// // Only events with available tickets (tickets > 0)
const availableEvents = events.filter(event => event.tickets > 0)
// // Only music events
const musicEvents = events.filter(event => event.category === "music")
// // Formatted as: "Concert - 150 tickets"
const formattedList = events.map(event => `${event.name} - ${event.tickets} tickets`)
// // Sorted by number of tickets (most first)
const sortByTickets = events.sort((a, b) => b.tickets - a.tickets) 
// // Describe your step-by-step approach. Which methods would you use and in what order?

console.log(availableEvents)
console.log("--------------------------------------")
console.log(musicEvents)
console.log("--------------------------------------")
console.log(formattedList)
console.log("--------------------------------------")
console.log(sortByTickets)

//Practice Question 9: Debugging - Find the Problems

function calculateAverage(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
      total = total + numbers[i];
    }

    const average = total / numbers.length;

    if (numbers.length = 0) {
      return "Cannot calculate average of empty array";
    }

    return average;
  }

  const grades = [80, 90, 85];
  console.log(calculateAverage(grades));

//Practice Question 10: Design a Solution

// Scenario: You're building a simple task manager that:

// Stores tasks with: id, title, completed (boolean), priority ("low", "medium", "high")
// Can add new tasks
// Can mark a task as completed
// Can delete a task
// Can show all incomplete tasks
// Can show tasks filtered by priority
// Your task: Describe how you would structure this system.

// Consider:

// How would you store the tasks?
// How would the addTask function work?
// How would markCompleted find and update the right task?
// Which array method is best for getTasksByPriority?
// What edge cases should you handle?

const tasks = [
  { id: 1, title: "Learn JavaScript", completed: false, priority: "high" }
];
let nextID = 2;

const addTask = ({title, completed, priority}) => {
  tasks.push({
    id: nextID++,
    title,
    completed,
    priority
  })
}

const markCompleted = (title) => {
  tasks.find(task => task.title === title).completed = true
}

const getTasksByPriority = (priority) => {
  return tasks.filter(task => task.priority === priority && !task.completed )
}

const toAdd = {title: "Learn TypeScript", completed: false, priority: "high"}

addTask(toAdd);
console.log(tasks)
markCompleted("Learn JavaScript")
console.log(tasks)
console.log(getTasksByPriority("high"))


//test

const user = {
  name: "Matti",
  address: {
    city: "Helsinki",
    street: "Mannerheimintie 1"
  },
  hobbies: ["coding", "gaming"]
};

console.log(user.phone?.number);

const products = [
  { name: "Laptop", price: 999, category: "electronics" },
  { name: "Coffee", price: 5, category: "food" },
  { name: "Phone", price: 699, category: "electronics" },
  { name: "Bread", price: 3, category: "food" },
  { name: "Tablet", price: 449, category: "electronics" }
];

const expensiveElectronics = products
  .filter(p => p.category === "electronics")
  .filter(p => p.price > 500)
  .map(p => p.name)
  .sort();

console.log(expensiveElectronics);