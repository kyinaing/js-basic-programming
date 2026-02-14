//Exercise 1: Create a Book Object
console.log("---Exercise 1: Create a Book Object---");
//Create a book object with title, author, pages, and a method that returns a description.
const books = [
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208,
    rating: 4.6,
    description:
      "A young shepherd travels the world to find his destiny and discover the meaning of life.",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    pages: 320,
    rating: 4.8,
    description:
      "A practical guide to building good habits and breaking bad ones through small changes.",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    pages: 464,
    rating: 4.7,
    description:
      "A handbook of best practices for writing clean, readable, and maintainable code.",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    pages: 304,
    rating: 4.5,
    description:
      "Explains how focused work can help you succeed in a distracted world.",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    pages: 352,
    rating: 4.9,
    description:
      "Timeless advice and techniques for becoming a better software developer.",
  },
  {
    title: "1984",
    author: "George Orwell",
    pages: 328,
    rating: 4.4,
    description:
      "A dystopian novel about surveillance, control, and loss of freedom.",
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    pages: 310,
    rating: 4.8,
    description:
      "A fantasy adventure about a hobbit who joins a quest to reclaim a lost treasure.",
  },
];

const getDescription = (title) => {
  let description;
  books.forEach((book) => {
    if (book.title === title) {
      description = book.description;
    }
  });
  return description;
};

const title = "1984";

console.log(`The Description of ${title} is: ${getDescription(title)}`);

//Exercise 2: Array of Products
console.log("---Exercise 2: Array of Products---");
//Create an array of products and write functions to:

const products = [
  {
    name: "Laptop",
    price: 1200,
    inStock: true,
  },
  {
    name: "Smartphone",
    price: 800,
    inStock: false,
  },
  {
    name: "Headphones",
    price: 150,
    inStock: true,
  },
  {
    name: "Keyboard",
    price: 100,
    inStock: true,
  },
  {
    name: "Monitor",
    price: 300,
    inStock: false,
  },
];

// Find the most expensive product
const findMostExpensive = products.reduce((prev, current) => {
  return prev.price > current.price ? prev : current;
}).name;

// Group products by price range
const groupByPrice = products.reduce((acc, product) => {
  let catagory = "Premium";
  if (product.price < 500) catagory = "Budget";
  else if (product.price < 1000) catagory = "MidRange";

  if (!acc[catagory]) {
    acc[catagory] = [];
  }

  acc[catagory].push(product);

  return acc;
}, {});

// Filter products by price range
const filterProductByPrice = (min, max) => {
  return products.filter(
    (product) => product.price >= min && product.price <= max
  );
};

// Count in-stock products

const stockSummary = products.reduce(
  (acc, product) => {
    if (product.inStock) {
      acc.inStock++;
    } else {
      acc.outOfStock++;
    }
    return acc;
  },
  { inStock: 0, outOfStock: 0 }
);

let min = 100;
let max = 1000;

const filter = filterProductByPrice(min, max);

console.log(findMostExpensive);
console.log(groupByPrice);
console.log(
  `The products between your minium price ${min} and maximum price ${max} are: ${JSON.stringify(
    filter
  )}`
);
console.log(stockSummary);

//Exercise 3: Address Book
console.log("---Exercise 3: Address Book---");
// Create an address book (array of contacts) with name, phone, and email. Write functions to:
const addressBook = [
  {
    name: "John Smith",
    phone: "+358 40 123 4567",
    email: "john.smith@email.com",
  },
  {
    name: "Anna Korhonen",
    phone: "+358 50 987 6543",
    email: "anna.korhonen@email.com",
  },
  {
    name: "Michael Brown",
    phone: "+1 555 234 7890",
    email: "michael.brown@email.com",
  },
  {
    name: "Sara Ahmed",
    phone: "+44 7700 900123",
    email: "sara.ahmed@email.com",
  },
  {
    name: "Kyi Naing Htet",
    phone: "+358 41 555 8899",
    email: "kyi.naing.htet@email.com",
  },
];
// Add a contact
const addContact = (name, phone, email) => {
  addressBook.push({ name, phone, email });
};
// Search by name
const searchByName = (name) => {
  return addressBook.find((book) => book.name === name);
};
// Delete a contact
const deleteContact = (searchData) => {
  addressBook.splice(
    addressBook.findIndex(
      (a) =>
        a.name === searchData ||
        a.phone === searchData ||
        a.email === searchData
    ),
    1
  );
};

const name = "user 1";
const phone = "+358 44 9518734";
const email = "user1@email.com";

const searchName = "Anna Korhonen";

const deleteData = "user1@email.com";

addContact(name, phone, email);
console.log("After adding your contact...");
console.log(addressBook);

const searchResult = searchByName(searchName);
console.log("Your search result is ...");
console.log(searchResult);
deleteContact(deleteData);
console.log("After deleting your contact...");
console.log(addressBook);

//Exercise 4: Bank Account
console.log("---Exercise 4: Bank Account---");
//Create a bank account object with balance and methods to deposit, withdraw, and get balance.

const coreBanking = {
  bankAccounts: [
    {
      id: 1,
      accountHolderName: "Kyi Naing Htet",
      accountNumber: "FI78 1234 5600 0007",
      accountType: "Savings",
      currency: "EUR",
      balance: 1250.75,
      balanceHistory: [],
      status: "Active",
    },
    {
      id: 2,
      accountHolderName: "Anna Korhonen",
      accountNumber: "FI21 9876 5400 1234",
      accountType: "Checking",
      currency: "EUR",
      balance: 3200.0,
      balanceHistory: [],
      status: "Active",
    },
    {
      id: 3,
      accountHolderName: "John Smith",
      accountNumber: "GB33 BUKB 2020 1555 5555",
      accountType: "Savings",
      currency: "GBP",
      balance: 850.4,
      balanceHistory: [],
      status: "Active",
    },
    {
      id: 4,
      accountHolderName: "Sara Ahmed",
      accountNumber: "US64 SVBK 1000 0000 0000",
      accountType: "Business",
      currency: "USD",
      balance: 10250.9,
      balanceHistory: [],
      status: "Frozen",
    },
    {
      id: 5,
      accountHolderName: "Mikko Laine",
      accountNumber: "FI49 1122 3300 4455",
      accountType: "Savings",
      currency: "EUR",
      balance: 150.0,
      balanceHistory: [],
      status: "Closed",
    },
  ],
  //Create the Bank Account
  addBankAccount(newAccount) {
    const nameExists = this.bankAccounts.some(
      (account) => account.accountHolderName === newAccount.accountHolderName
    );
    if (!nameExists) {
      this.bankAccounts.push(newAccount);
      console.log("Account added successfully");
    } else {
      console.log("Account holder name already exists");
    }
    // return "Done";
  },
  //Deposit Money (Add Funds)
  addFunds(addFund) {
    if (addFund.depositAmount <= 0) {
      console.log("Your deposit amount must be greater than 0");
      return;
    }

    const account = this.bankAccounts.find(
      (acc) =>
        acc.accountHolderName === addFund.accountHolderName &&
        acc.accountNumber === addFund.accountNumber
    );

    if (!account) {
      console.log("Account Holder name or your Account Number cannot be found");
      return;
    }

    if (account.status !== "Active") {
      console.log(
        `Your Account is ${account.status}. Deposits are only allowed for Active accounts.`
      );
      return;
    }

    const oldBalance = account.balance;
    const newBalance = oldBalance + addFund.depositAmount;

    account.balanceHistory.push({
      date: new Date().toLocaleDateString(),
      type: "deposit",
      amount: addFund.depositAmount,
      oldBalance: oldBalance,
      newBalance: newBalance,
    });

    account.balance = newBalance;
    console.log(
      `Deposit successful! Your updated balance is: ${account.balance} ${account.currency}`
    );
    console.log(account.balanceHistory)
  },

  withdrawFunds(withdraw) {
    if (withdraw.withdrawAmount <= 0) {
      console.log("Your withdraw amount must be greater than 0");
      return;
    }

    const account = this.bankAccounts.find(
      (acc) =>
        acc.accountHolderName === withdraw.accountHolderName &&
        acc.accountNumber === withdraw.accountNumber
    );

    if (!account) {
      console.log("Account Holder name or your Account Number cannot be found");
      return;
    }

    if (account.status !== "Active") {
      console.log(
        `Your Account is ${account.status}. Deposits are only allowed for Active accounts.`
      );
      return;
    }

    const oldBalance = account.balance;
    const newBalance = oldBalance - withdraw.withdrawAmount;

    account.balanceHistory.push({
      date: new Date().toLocaleDateString(),
      type: "withdraw",
      amount: withdraw.withdrawAmount,
      oldBalance: oldBalance,
      newBalance: newBalance,
    });

    account.balance = newBalance;
    console.log(
      `Withdraw successful! Your updated balance is: ${account.balance} ${account.currency}`
    );
    console.log(account.balanceHistory)
  },

  getBalance(balance) {
    const account = this.bankAccounts.find(
      (acc) =>
        acc.accountHolderName === balance.accountHolderName ||
        acc.accountNumber === balance.accountNumber
    );

    if (account.status !== "Active") {
      console.log(
        `Your Account is ${account.status}. But your balance is ${account.balance} ${account.currency}`
      );
      return;
    }
    console.log(
      `Your account balance is: ${account.balance} ${account.currency}`
    );
  },
};

const newAccount = {
  id: 6,
  accountHolderName: "Greenwoods",
  accountNumber: "FI49 1122 4400 5566",
  accountType: "Savings",
  currency: "EUR",
  balance: 350.0,
  balanceHistory: [],
  status: "Active",
};

const deposit = {
  accountHolderName: "Greenwoods",
  accountNumber: "FI49 1122 4400 5566",
  depositAmount: 350.0,
};

const withdraw = {
  accountHolderName: "Greenwoods",
  accountNumber: "FI49 1122 4400 5566",
  withdrawAmount: 100.0,
};

const balance = {
  accountHolderName: "Greenwoods",
  accountNumber: "FI49 1122 4400 5566",
};

coreBanking.addBankAccount(newAccount);
console.log(coreBanking.bankAccounts);
coreBanking.addFunds(deposit);
coreBanking.withdrawFunds(withdraw);
coreBanking.getBalance(balance);
//Exercise 5: Recipe Manager
console.log("---Exercise 5: Recipe Manager---");
//Create a recipe object with ingredients (array of objects) and steps. Calculate total cost.

const recipeManager = {
  recipes: [
    {
      id: 1,
      recipeName: "Chicken Fried Rice",
      category: "Main Dish",
      servings: 2,
      ingredients: [
        {
          name: "Chicken Breast",
          quantity: 0.2,
          unit: "kg",
          unitCost: 12.00
        },
        {
          name: "Rice",
          quantity: 0.15,
          unit: "kg",
          unitCost: 2.00
        },
        {
          name: "Egg",
          quantity: 2,
          unit: "pcs",
          unitCost: 0.30
        },
        {
          name: "Soy Sauce",
          quantity: 0.02,
          unit: "liter",
          unitCost: 3.00
        }
      ],
      steps: [
        "Cook the rice and let it cool",
        "Cut chicken into small pieces",
        "Fry chicken until cooked",
        "Add egg and stir",
        "Add rice and soy sauce",
        "Mix well and serve"
      ]
    },
    {
      id: 2,
      recipeName: "Pasta Carbonara",
      category: "Main Dish",
      servings: 3,
      ingredients: [
        {
          name: "Pasta",
          quantity: 0.25,
          unit: "kg",
          unitCost: 1.50
        },
        {
          name: "Bacon",
          quantity: 0.15,
          unit: "kg",
          unitCost: 18.00
        },
        {
          name: "Egg",
          quantity: 2,
          unit: "pcs",
          unitCost: 0.30
        },
        {
          name: "Parmesan Cheese",
          quantity: 0.05,
          unit: "kg",
          unitCost: 20.00
        }
      ],
      steps: [
        "Boil pasta until al dente",
        "Fry bacon until crispy",
        "Mix eggs and cheese",
        "Combine pasta with bacon",
        "Add egg mixture and stir quickly"
      ]
    }
  ],
  //Create the Recipe Object
  createRecipe(addRecipe) {
    if (typeof addRecipe !== "object") {
      console.log("Your data should be object.");
      return;
    }
    const recipe = this.recipes.find(
      (rec) =>
        rec.recipeName.toLowerCase() === addRecipe.recipeName.toLowerCase()
    );

    if (!recipe) {
      this.recipes.push(addRecipe);
      console.log("Your new recipe is already added.");
      console.log(this.recipes);
      return;
    }

    console.log("Your recipe is already exist.");
    console.log(recipe);
  },
  //Ingredients as Objects
  findIngredients(recipeName) {
    const recipe = this.recipes.find((rec) => rec.recipeName === recipeName);

    if (!recipe) {
      console.log("Your recipe name is not exist.");
      return;
    }

    console.log("The ingredients of your recipe ...");
    console.log(recipe.ingredients);
  },
  findSteps(recipeName) {
    const recipe = this.recipes.find((rec) => rec.recipeName === recipeName);

    if (!recipe) {
      console.log("Your recipe name is not exist.");
      return;
    }

    console.log("The cooking steps of your recipe ...");
    console.log(recipe.steps);
  },
  findTotalCost(recipeName) {
    const recipe = this.recipes.find((rec) => rec.recipeName === recipeName);

    if (!recipe) {
      console.log("Your recipe name is not exist.");
      return;
    }

    let totalCost = 0;
    this.recipes.forEach((recipe) => {
      recipe.ingredients.forEach((ingredient) => {
        totalCost += (ingredient.quantity * ingredient.unitCost);
      });
    });
    console.log("The ingredients of your recipe ...");
    console.log(recipe.ingredients);
    return totalCost.toFixed(2);
  },
};

const addRecipe = {
  id: 3,
  recipeName: "Vegetable Omelette",
  category: "Breakfast",
  servings: 1,
  ingredients: [
    {
      name: "Egg",
      quantity: 3,
      unit: "pcs",
      unitCost: 0.30
    },
    {
      name: "Onion",
      quantity: 0.05,
      unit: "kg",
      unitCost: 6.00
    },
    {
      name: "Tomato",
      quantity: 0.05,
      unit: "kg",
      unitCost: 8.00
    },
    {
      name: "Bell Pepper",
      quantity: 0.05,
      unit: "kg",
      unitCost: 10.00
    },
    {
      name: "Olive Oil",
      quantity: 0.01,
      unit: "liter",
      unitCost: 6.00
    }
  ],
  steps: [
    "Chop all vegetables",
    "Beat the eggs in a bowl",
    "Heat oil in a pan",
    "Add vegetables and cook lightly",
    "Pour eggs into the pan",
    "Cook until set and serve"
  ]
};

const recipeName = "Pasta Carbonara";

recipeManager.createRecipe(addRecipe);
recipeManager.findIngredients(recipeName);
recipeManager.findSteps(recipeName);
const totalCost = recipeManager.findTotalCost(recipeName);
console.log(`Your recipe's total ingredients cost is: ${totalCost}`);
