//Example 1: Factorial
function factorial(n: number) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}

console.log(factorial(5)); // 120 (5 × 4 × 3 × 2 × 1)

//Example 2: Find All Even Numbers
function findEvens(numbers: number[]) {
  const evens = [] as number[];

  for (const num of numbers) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }

  return evens;
}

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(findEvens(nums)); // [2, 4, 6, 8, 10]

//Example 3: Count Occurrences
function countOccurrences(arr: string[], target: string) {
  let count = 0;

  for (const item of arr) {
    if (item === target) {
      count++;
    }
  }

  return count;
}

const fruits = ["apple", "banana", "apple", "orange", "apple"];
console.log(countOccurrences(fruits, "apple")); // 3

//Example 4: Reverse a String
function reverseString(str: string) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return reversed;
}

console.log(reverseString("hello")); // "olleh"



export {};
