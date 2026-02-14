//Example 1: Shopping Cart
const cart = [
    { id: 1, name: "Laptop", price: 999, quantity: 1 },
    { id: 2, name: "Mouse", price: 25, quantity: 2 }
  ];

const calculateTotal = (cart) => {
    let total = 0;
    for (const item of cart) {
        total += item.price * item.quantity;
    }
    return total;
}

console.log(`Total: $${calculateTotal(cart)}`);  // Total: $1049

//Example 2: Student Grade Manager
const student = {
    name: "Emma",
    grades: [85, 90, 78, 92, 88],

    getAverage() {
        const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
        return sum / this.grades.length;
    }
}

console.log(`${student.name}'s average: ${student.getAverage()}`);
// Emma's average: 86.6

//Example 3: User Authentication
const users = [
    { username: "alice", password: "pass123", isActive: true },
    { username: "bob", password: "secret", isActive: false }
  ];

console.log(users)
const login = (username, password) => {
    for (const user of users) {
        if (user.username === username && user.password === password) {
            if (user.isActive) {
                user.lastLogin = new Date();
                console.log("Login successful");
                return true;
            } else {
                console.log("Account is inactive.");
                return false;
            }
        } 
    } 
    console.log("Invalid credentials.")
    return false;
}

login("alice", "pass123");