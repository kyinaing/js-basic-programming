// ✅ Exercise 1: Student Grades
//Given an array of student objects with grades, find the average grade of passing students (grade >= 60).
// 🏫 Real-World Scenario

// You are building a student management system for a school.
// Teachers want to see the average grade of students who passed the course.

// A student passes if their grade is 60 or higher.
console.log("✅ Exercise 1: Student Grades");

interface Student {
  id: number;
  name: string;
  subject: string;
  grade: number;
}

const studentDatas: Student[] = [
  { id: 1, name: "Anna Korhonen", subject: "Math", grade: 78 },
  { id: 2, name: "John Smith", subject: "Math", grade: 55 },
  { id: 3, name: "Sara Ahmed", subject: "Math", grade: 92 },
  { id: 4, name: "Mikko Laine", subject: "Math", grade: 61 },
  { id: 5, name: "Liam Brown", subject: "Math", grade: 43 },
];

const findPassingAverage = (students: Student[]): number => {
  const totalPassingGrade = students
    .filter((student) => student.grade > 60)
    .reduce((acc, current) => acc + current.grade, 0);
  return (
    totalPassingGrade / students.filter((student) => student.grade > 60).length
  );
};

console.log(
  `The average grade of passing students (grade >= 60) is: ${findPassingAverage(
    studentDatas
  )}`
);

//✅ Exercise 2: Product Filter
//Filter products by multiple criteria and calculate total discounted price.
// 🛒 Real-World Scenario

// You are working on an online shop.
// Users want to filter products and see the final price after discount.

interface Products {
  id: number;
  name: string;
  category: string;
  price: number;
  discount: number;
  inStock: boolean;
}

type DiscountMap = Record<string, { DiscountAmount: number }[]>;

const productDatas: Products[] = [
  {
    id: 101,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    discount: 10,
    inStock: true,
  },
  {
    id: 102,
    name: "Headphones",
    category: "Electronics",
    price: 150,
    discount: 20,
    inStock: true,
  },
  {
    id: 103,
    name: "Coffee Maker",
    category: "Home",
    price: 90,
    discount: 0,
    inStock: false,
  },
  {
    id: 104,
    name: "Keyboard",
    category: "Electronics",
    price: 100,
    discount: 15,
    inStock: true,
  },
  {
    id: 105,
    name: "Notebook",
    category: "Stationery",
    price: 5,
    discount: 0,
    inStock: true,
  },
];

const findDiscountedPrice = (category: string, stockStatus: boolean) => {
  const filterProducts = productDatas.filter(
    (product) =>
      product.category === category && product.inStock === stockStatus
  );
  if (filterProducts.length === 0) {
    throw new Error("No products found for this category and stock status");
  }
  const itemsDiscountAmount = filterProducts.reduce(
    (acc: DiscountMap, current: Products) => {
      if (!acc[current.name] || acc[current.name] === undefined) {
        acc[current.name] = [];
      }
      acc[current.name]!.push({
        DiscountAmount: (current.price * current.discount) / 100,
      });
      return acc;
    },
    {} as DiscountMap
  );
  const totalPrice = filterProducts.reduce(
    (sum, current) => sum + (current.price * (100 - current.discount)) / 100,
    0
  );
  return [itemsDiscountAmount, totalPrice];
};

// try {
//   const resultDiscount = findDiscountedPrice("Electronics", true)
//   console.log(resultDiscount)
// }

const [discounts, total] = findDiscountedPrice("Electronics", true);
console.log("Discount Details:", JSON.stringify(discounts, null, 2));
console.log("Total Price after discounts:", total);

// ✅ Exercise 3: Word Statistics
// 📖 Real-World Scenario
//Count words, find longest word, and filter words by length from a text string.
// You are building a text analysis tool (for blogs or essays).

const text =
  "Learning JavaScript requires patience practice and curiosity about how things work";

const words = text.split(" ");
const countWords = words.length;
const longestWords = words.reduce((acc, word) =>
  acc.length > word.length ? acc : word
);
const filterWords = (length: number) => {
  return words.filter((word) => word.length > length);
};
const filterWordsResult = filterWords(5);

console.log(`The Total Word Counts: ${countWords}`);
console.log(`The longest Words: ${longestWords}`);
console.log(`The filter Words by length: ${filterWordsResult}`);

// ✅ Exercise 4: Data Transformation
// 👥 Real-World Scenario

// You receive user data from an API, but your app needs fast lookup by ID.
interface User {
  id: number;
  name: string;
  email: string;
}
//type DiscountMap = Record<string, { DiscountAmount: number }[]>;
type UserObject = Record<number, User>;

const userData: User[] = [
  { id: 1, name: "Kyi Naing Htet", email: "kyi@email.com" },
  { id: 2, name: "Anna Korhonen", email: "anna@email.com" },
  { id: 3, name: "John Smith", email: "john@email.com" },
];

const lookupData = (userDatas: User[]) => {
  return userDatas.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {} as UserObject);
};

const userLookup = lookupData(userData);
console.log(JSON.stringify(userLookup, null, 1));
console.log(userLookup[2]);

// ✅ Exercise 5: Shopping Cart
// 🛍️ Real-World Scenario

// You are building a shopping cart system for an e-commerce website.
// Implement cart operations: add, remove, update quantity, calculate total, apply discount.

interface Cart {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

const cartData = [
  { productId: 1, name: "Laptop", price: 1200, quantity: 1, discount: 10 },
  { productId: 2, name: "Mouse", price: 25, quantity: 2, discount: 0 },
  { productId: 3, name: "USB Cable", price: 10, quantity: 3, discount: 20 },
];

const addCart = (
  name: string,
  price: number,
  quantity: number,
  discount: number = 0
) => {
  let currentPID = cartData.reduce(
    (acc, product) => (acc > product.productId ? acc : product.productId),
    0
  );
  cartData.push({ productId: ++currentPID, name, price, quantity, discount });
  console.log(
    `Successfully Added: {ProductID: ${++currentPID}, Name: ${name}}`
  );
};

const deleteCart = (identifier: string | number) => {
  const index = cartData.findIndex((cart) =>
    typeof identifier === "string"
      ? cart.name === identifier
      : cart.productId === identifier
  );
  if (index != -1) {
    const [deletedItem] = cartData.splice(index, 1);
    if (deletedItem) {
      console.log(`Successfully Deleted: Name: ${deletedItem.name}`);
    }
  }
};

const updateQuantity = (name: string, quantity: number) => {
  const findCart = cartData.find((cart) => cart.name === name);
  if (!findCart) return;
  console.log(
    `Successfully Updated the Quantity: Name: ${findCart.name} Quantity from ${findCart.quantity} to ${quantity}`
  );
  findCart.quantity = quantity;
};

const applyDiscount = () => {
  return cartData.map((cart) => (cart.price * (100 - cart.discount)) / 100);
};

const calculateTotal = () => {
  const afterDiscount = applyDiscount();
  return afterDiscount.reduce((sum, current) => sum + current);
};

addCart("Monitor", 800, 1, 10);
addCart("Keyboard", 25, 1, 10);
console.log(`After Add Cart${JSON.stringify(cartData, null, 2)}`);
deleteCart(5);
console.log(`After Delete Cart${JSON.stringify(cartData, null, 2)}`);
updateQuantity("Mouse", 4);
console.log(
  `After Apply Discount: ${JSON.stringify(applyDiscount(), null, 2)}`
);
console.log(`The Total: ${calculateTotal()}`);

// ✅ Exercise 6: Array Flattening
// 🧩 Real-World Scenario
//Flatten a deeply nested array using reduce.
// You are processing nested data from a backend system (categories, folders, menus).

const nestedArray = [1, [2, [3, [4, 5]], 6], [7, 8], 9];

const deepFlatten = (arr: any[]) => {
  return arr.reduce((acc, current) => {
    if (Array.isArray(current)) {
      return acc.concat(deepFlatten(current));
    } else {
      return acc.concat(current);
    }
  }, []);
};

const flatten = (arr: any[]) => {
  return arr.reduce((acc, current) => {
    if (Array.isArray(current)) {
      return [...acc, ...flatten(current)];
    } else {
      return [...acc, current]
    }
  }, []);
};

console.log(flatten(nestedArray))
console.log(deepFlatten(nestedArray));

export {};
