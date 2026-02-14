//Part 1: Object Destructuring
const person = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};

// Old way
//   const name = person.name;
//   const age = person.age;
//   const email = person.email;

// New way (destructuring)
const { name, age, email } = person;

console.log(name); // Alice
console.log(age); // 30
console.log(email); // alice@example.com

//Renaming During Destructuring --------------------

const person2 = {
  name: "Alice",
  age: 30,
};

// Rename 'name' to 'personName'
const { name: personName, age: personAge } = person2;

console.log(personName); // Alice
console.log(personAge); // 30

//Default Values ------------------------------------------
const person3 = {
  name: "Alice",
  // age is missing
};

// Provide default value
const { name2, age2 = 25 } = person;

console.log(name2); // Alice
console.log(age2); // 25 (default used)

//Destructuring Function Parameters ------------------------
function greetPerson({ name, age }) {
  console.log(`Hello, ${name}! You are ${age} years old.`);
}

const person4 = { name: "Alice", age: 30 };
greetPerson(person); // Hello, Alice! You are 30 years old.

//Part 2: Object Shorthand and Methods ----------------------
//Property Shorthand ----------------------------------------

const name3 = "Alice";
const age3 = 30;

// Old way
const person5 = {
  name: name,
  age: age,
};

// New way (shorthand)
const person6 = {
  name, // Same as name: name
  age, // Same as age: age
};

//Method Shorthand---------------------------------------------
// Old way
const person7 = {
  name: "Alice",
  greet: function () {
    console.log(`Hello, I&#39;m ${this.name}`);
  },
};

// New way (method shorthand)
const person8 = {
  name: "Alice",
  greet() {
    console.log(`Hello, I&#39;m ${this.name}`);
  },
};

person8.greet(); // Hello, I'm Alice

//Computed Property Names-------------------------------------
const propertyName = "age";
const propertyValue = 30;

const person9 = {
  name: "Alice",
  [propertyName]: propertyValue, // age: 30
};

console.log(person9.age); // 30

//Part 3: Nested Objects--------------------------------------------
//Working with Nested Objects------------------------------------------
const user = {
  name: "Alice",
  age: 30,
  address: {
    street: "123 Main St",
    city: "New York",
    country: "USA",
  },
  social: {
    twitter: "@alice",
    github: "alice123",
  },
};

// Accessing nested properties
console.log(user.address.city); // New York
console.log(user.social.twitter); // @alice

// Destructuring nested objects
const {
  address: { city, country },
  social: { twitter },
} = user;
console.log(city); // New York
console.log(country); // USA
console.log(twitter); // @alice

//Optional Chaining----------------------------------------------------
const user2 = {
  name: "Alice",
  // address is missing
};

// Old way - might cause error
// console.log(user.address.city);  // ERROR!

// Safe way - check each level
console.log(user2.address && user.address.city); // undefined

// Best way - optional chaining
console.log(user2.address?.city); // undefined (no error!)

//Part 4: Spreading and Copying Objects-------------------------------
//Spread Operator-----------------------------------------------------
const personA = {
  name: "Alice",
  age: 30,
};

// Copy and add properties
const employee = {
  ...personA, // Copy all properties from person
  job: "Developer",
  salary: 80000,
};

console.log(employee);
// { name: "Alice", age: 30, job: "Developer", salary: 80000 }

//Merging Objects-------------------------------------------------------------
const defaults = {
  theme: "light",
  fontSize: 14,
  notifications: true,
};

const userPreferences = {
  fontSize: 16,
  notifications: false,
};

// Merge (later properties override earlier ones)
const settings = {
  ...defaults,
  ...userPreferences,
};

console.log(settings);
// { theme: "light", fontSize: 16, notifications: false }

//Shallow vs Deep Copy--------------------------------------------------------
const original = {
  name: "Alice",
  address: {
    city: "New York",
  },
};

// Shallow copy (only copies top level)
const shallowCopy = { ...original };
shallowCopy.address.city = "Boston";

console.log(original.address.city); // Boston (changed!)
console.log(shallowCopy.address.city); // Boston

// Deep copy (copies all levels)
const deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.address.city = "Chicago";

console.log(original.address.city); // Boston (unchanged!)
console.log(deepCopy.address.city); // Chicago

//Part 5: Object Factory Functions--------------------------------------------
//Create objects with consistent structure:--------------------------------------
function createPerson(name, age, email) {
  return {
    name,
    age,
    email,
    greet() {
      console.log(`Hello, I&#39;m ${this.name}`);
    },
    getInfo() {
      return `${this.name} (${this.age})`;
    },
  };
}

//Alice
//   {
//     name: 'Alice',
//     age: 30,
//     email: 'alice@example.com',
//     greet: [Function: greet],
//     getInfo: [Function: getInfo]
//   }

const alice = createPerson("Alice", 30, "alice@example.com");
const bob = createPerson("Bob", 25, "bob@example.com");

console.log(alice);
alice.greet(); // Hello, I'm Alice
console.log(bob.getInfo()); // Bob (25)

//Factory with Validation-----------------------------------------------
function createUser(name, age, email) {
  // Validation
  if (!name || typeof name !== "string") {
    throw new Error("Name must be a non-empty string");
  }

  if (!age || age < 0 || age > 120) {
    throw new Error("Age must be between 0 and 120");
  }

  if (!email || !email.includes("@")) {
    throw new Error("Invalid email address");
  }

  // Return valid object
  return {
    name,
    age,
    email,
    createdAt: new Date(),
  };
}

try {
  const user = createUser("Alice", 30, "alice@example.com");
  console.log(user);
} catch (error) {
  console.error(error.message);
}

//Part 6: Object Validation Patterns-----------------------
//Property Existence Checks-------------------
function validatePerson(obj) {
  const requiredProps = ["name", "age", "email"];
  const missing = [];

  for (const prop of requiredProps) {
    if (!(prop in obj)) {
      missing.push(prop);
    }
  }

  if (missing.length > 0) {
    throw new Error(`Missing properties: ${missing.join(", ")}`);
  }

  return true;
}

// validatePerson(person);  // Error: Missing properties: email
const personValidate = { name: "Alice", age: 30 };
try {
  validatePerson(personValidate);
} catch (error) {
  console.error(error.message);
}

//Type Validation-----------------------------------------------------------
function validateUser(user) {
  if (typeof user.name !== "string") {
    throw new Error("Name must be a string");
  }

  if (typeof user.age !== "number" || user.age < 0) {
    throw new Error("Age must be a positive number");
  }

  if (typeof user.email !== "string" || !user.email.includes("@")) {
    throw new Error("Invalid email");
  }

  return true;
}
try {const userValidate = validateUser({name: "123", age: 30, email: "alice@example.com"});
console.log(userValidate)
} catch (error) {
    console.error(error.message)
}

//Schema Validation Function--------------------------------------------------
function validateSchema(obj, schema) {
    for (const [key, validator] of Object.entries(schema)) {
      if (!(key in obj)) {
        throw new Error(`Missing property: ${key}`);
      }
      
      if (!validator(obj[key])) {
        throw new Error(`Invalid value for ${key}`);
      }
    }
    
    return true;
  }
  
  // Define schema
  const userSchema = {
    name: (value) => typeof value === "string" && value.length > 0,
    age: (value) => typeof value === "number" && value > 0 && value < 120,
    email: (value) => typeof value === "string" && value.includes("@")
  };
  
  // Validate
  console.log("The first part of Schema Validation ======")
  const user3 = { name: "Alice", age: 30, email: "alice@example.com" };
  validateSchema(user3, userSchema);  // Pass!
  
  console.log("The second part of Schema Validation ======")
  const invalidUser = { name: "", age: -5, email: "invalid" };
  try {
    validateSchema(invalidUser, userSchema); 
  } catch (error) {
    console.error(error.message)
  } // Error!

//Part 7: Common Object Patterns---------------------------------------
//Options Object Pattern------------------------
function createWindow(options = {}) {
    // Provide defaults
    const defaults = {
      width: 800,
      height: 600,
      title: "New Window",
      resizable: true
    };
    
    // Merge with user options
    const config = { ...defaults, ...options };
    
    console.log(`Creating window: ${config.title}`);
    console.log(`Size: ${config.width}x${config.height}`);
    console.log(`Resizable: ${config.resizable}`);
  }
  
  createWindow();  // Uses all defaults
  createWindow({ title: "My App", width: 1024 });  // Override some

//Builder Pattern -------------------------------------------------------
class QueryBuilder {
    constructor() {
      this.query = {};
    }
    
    select(fields) {
      this.query.select = fields;
      return this;  // Return this for chaining
    }
    
    from(table) {
      this.query.from = table;
      return this;
    }
    
    where(condition) {
      this.query.where = condition;
      return this;
    }
    
    build() {
      return this.query;
    }
  }
  
  const query = new QueryBuilder()
    .select(["name", "age"])
    .from("users")
    .where("age > 18")
    .build();
  
  console.log(query);
  // { select: ["name", "age"], from: "users", where: "age > 18" }