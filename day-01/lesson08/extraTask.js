//Task 1: Create Your First Object (Easy)
const student = {};

const createObject = (student) => {
  student.name = "Kyi Naing Htet";
  student.age = "36";
  student.city = "Kitee";
  console.log(
    `Hello! My name is ${student.name}, I'm ${student.age} years old, and I live in ${student.city}.`
  );
  return;
};

createObject(student);

//Task 2: Access and Modify Properties (Easy)
//Goal: Practice reading and changing object properties.
const product = {
  name: "Coffee",
  price: 4.5,
  inStock: true,
};

console.log(`$${product.name} costs is ${product.price}€.`);
product.price = product.price + 0.5;
console.log(`New price: ${product.price}€.`);
console.log(product);

//Task 3: Nested Objects (Easy-Medium)
//Goal: Work with objects inside objects.

const user = {
  username: "kyi",
  email: "kyinaing.htet@email.com",
  address: {
    street: "Romolantie 3",
    city: "Kitee",
    postalCode: "82500",
  },
};

console.log(
  `${user.username}'s address: ${user.address.street}, ${user.address.postalCode} ${user.address.city}`
);

//Task 4: Array of Objects (Medium)
//Goal: Work with a collection of similar objects.
const books = [
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: 1988,
    isRead: true,
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
    isRead: false,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
    isRead: true,
  },
];

const printBook = (books) => {
  console.log("All Books:");
  books.forEach((book) => {
    console.log(`- ${book.title}`);
  });
  console.log("\n");
  console.log("Books I haven't read:");
  books.forEach((book) => {
    if (!book.isRead) {
      console.log(`- ${book.title}`);
    }
  });
};

printBook(books);

//Task 5: Object Destructuring (Medium)
//Goal: Extract values from objects using destructuring.

const weather = {
  city: "Helsinki",
  temperature: 18,
  humidity: 65,
  wind: {
    speed: 12,
    direction: "SW",
  },
  conditions: "Partly cloudy",
};

const { city, temperature, conditions } = weather;
const { speed } = weather.wind;
//   const { wind: {speed}} = weather; // Same

console.log(
  `Weather in ${city}: ${temperature}°C, ${conditions}, Wind: ${speed}`
);

//Task 6: Object Methods (Medium)
//Goal: Add functions to objects.

const bankAccount = {
  owner: "Kyi",
  balance: 1000,
};

const deposit = (depositAmount) => {
  const newBalance = bankAccount.balance + depositAmount;
  bankAccount.balance = newBalance;
  console.log(
    `Deposited ${depositAmount}€. New balance: ${bankAccount.balance}.`
  );
  return;
};

const withdraw = (withdrawAmount) => {
  const newBalance = bankAccount.balance - withdrawAmount;
  if (newBalance < 0) {
    console.log(
      `Cannot withdraw ${withdrawAmount}€. Insufficient funds. Balance: ${bankAccount.balance}€.`
    );
    return;
  }
  bankAccount.balance = newBalance;
  console.log(
    `Withdrew ${withdrawAmount}€. New balance: ${bankAccount.balance}€.`
  );
};

const getStatement = () => {
  console.log(
    `Account holder: ${bankAccount.owner} | Balance: ${bankAccount.balance}€.`
  );
};

const depositAmount = 500;
const withdrawAmount = 200;

deposit(depositAmount);
withdraw(withdrawAmount);
withdraw(2000);
getStatement();

//Task 7: Building Objects Dynamically (Medium-Hard)
//Goal: Create objects based on conditions.

const createPerson = (firstName, lastName, birthYear, email) => {
  const getAge = new Date().getFullYear() - birthYear;
  const person = {
    fullName: `${firstName} ${lastName}`,
    age: getAge,
    birthYear: birthYear,
  };
  if (email) {
    person.email = email;
  }
  return person;
};

const person1 = createPerson("Matti", "Virtanen", 1995, "matti@example.com");
const person2 = createPerson("Anna", "Korhonen", 2000);

console.log(person1);
console.log(person2);

//Task 8: Transform Array of Objects (Hard)

const orderProcess = {
  orders: [
    { id: 1, product: "Laptop", price: 999, quantity: 1, status: "delivered" },
    { id: 2, product: "Mouse", price: 29, quantity: 2, status: "delivered" },
    { id: 3, product: "Keyboard", price: 89, quantity: 1, status: "pending" },
    { id: 4, product: "Monitor", price: 349, quantity: 1, status: "delivered" },
    {
      id: 5,
      product: "Headphones",
      price: 149,
      quantity: 1,
      status: "cancelled",
    },
  ],

  totalCostDelivered() {
    return this.orders.reduce((total, order) => {
      if (order.status === "delivered") total += order.price * order.quantity;
      return total;
    }, 0);
  },
  getProductNames() {
    return this.orders
      .filter((order) => order.status === "delivered")
      .map((order) => order.product);
  },
  getMostExpensiveItem() {
    return this.orders.reduce((acc, order) => {
      return acc.price > order.price ? acc : order;
    });
  },
};

const totalDeliveredCost = orderProcess.totalCostDelivered();
console.log(`Total delivered value: ${totalDeliveredCost}€`);
const productName = orderProcess.getProductNames();
console.log(`Delivered products: ${JSON.stringify(productName)}`);
const mostExpensiveItem = orderProcess.getMostExpensiveItem();
console.log(
  `Most expensive item: ${mostExpensiveItem.product} (${mostExpensiveItem.price})€`
);

//Task 9: Object Spread and Copying (Hard)
//Goal: Copy and merge objects correctly.

const userObject = {
  id: 1,
  name: "Matti",
  settings: {
    theme: "dark",
    language: "fi",
    notifications: true,
  },
};

const updatedUser = { ...userObject };

const userWithNewSettings = {
  ...userObject, settings: {
    ...userObject.settings, theme: "light"
  }};


updatedUser.email = "kyi@example.com";
updatedUser.role = "admin";

console.log("User Object...");
console.log(userObject);
console.log("Updated User...");
console.log(updatedUser);
console.log("User With New Setting...");
console.log(userWithNewSettings);
