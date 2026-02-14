//Exercise 1: Sum of Numbers
//Write a function that calculates the sum of numbers from 1 to n.
const sumOfNumbers = (n: number) => {
  let sum = 0;
  //   console.log((n * (n + 1)) / 2);
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

console.log(sumOfNumbers(50));

//Exercise 2: FizzBuzz
// Print numbers 1-100, but:

// Print "Fizz" for multiples of 3
// Print "Buzz" for multiples of 5
// Print "FizzBuzz" for multiples of both

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
    continue;
  } else if (i % 3 === 0) {
    console.log("Fizz");
    continue;
  } else if (i % 5 === 0) {
    console.log("Buzz");
    continue;
  }
  console.log(i);
}

// Exercise 3: Find Minimum
// Write a function that finds the smallest number in an array.

const sampleNumbers: number[] = [45, 12, 89, 3, 27, 64, 5, 90, 18];
const findSmallestNumber = (numbers: number[]) => {
  // if (numbers.length === 0) return 0;
  let smallNumber = numbers[0] as number;
  for (let num of numbers) {
    smallNumber = smallNumber < num ? smallNumber : num;
  }
  return smallNumber;
};
console.log("The smallest number is:", findSmallestNumber(sampleNumbers));

//Exercise 4: Count Vowels
//Count how many vowels (a, e, i, o, u) are in a string.
const text = "I am studying information technology in Finland";

const findCountVowels = (string: string) => {
  let countVowels = 0;
  for (let i of string.toLowerCase()) {
    if (i === "a" || i === "e" || i === "i" || i === "o" || i === "u")
      countVowels++;
  }
  return countVowels;
};
console.log("The total counts of vowel in this string", findCountVowels(text));

//Exercise 5: Palindrome Checker
//Check if a string reads the same forwards and backwards.

const words = "RACECAR";

const palindromeChecker = (words: string) => {
  let reversed = "";
  for (let i = words.length - 1; i >= 0; i--) {
    reversed += words[i];
  }
  console.log(`Forwards: ${words}`);
  console.log(`Backwards: ${reversed}`);
  return reversed === words;
};

console.log(palindromeChecker(words));


//Exercise 6: Prime Numbers
//Find all prime numbers between 1 and 100.

const findPrimeNumber = (limit: number) => {
    for (let i = 2; i <= limit; i++) {
        let isPrime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            console.log(i)
        }
    }
}

const getPrimeNumber = (limit: number): number[] => {
    const primes: number[] = [];
    for (let i = 2; i <= limit; i++) {
        if (checkPrimeNumber(i)) {
            primes.push(i);
        }
    }
    return primes;
}
const checkPrimeNumber = (number: number): boolean => {
    for (let j=2; j<= Math.sqrt(number); j++) {
        if (number % j === 0) return false;
    }
    return true;
}
findPrimeNumber(50);
