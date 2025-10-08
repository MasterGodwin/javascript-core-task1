// JavaScript & ES6 Task Questions

// (1) Arrow Functions
// 1) Rewrite this into an arrow function and explain the difference: function multiply(a, b) { return a * b; }

const multiply = (a, b) => a * b; // Arrow function with implicit return
console.log(multiply(5, 4));

// 2) Fix the bug: const obj = { value: 10, getValue: () => this.value }; console.log(obj.getValue());

const obj = {
  value: 10,
  getValue() {  
    return this.value; // Use regular function to access 'this'
  }
};
console.log(obj.getValue());

// 3) Write an arrow function makeCounter() that returns another function to keep track of a counter.

const makeCounter = () => {
  let count = 0;
  return () => ++count; // Closure to keep track of count
}
const counter = makeCounter();
console.log(counter());

// 4) Convert this to an arrow function: setTimeout(function () { console.log(this); }, 1000);

setTimeout(() => { console.log(this); }, 1000); // Arrow function inherits 'this' from surrounding context
console.log("Arrow function in setTimeout executed");

// (2) Array Methods – Reduce
// 1) Flatten this array using reduce (deep flatten): const arr = [1, [2, [3, [4]]]];

const arr = [1, [2, [3, [4]]]];
const flatten = (array) => array.reduce((acc, val) =>  // Check if value is an array
  Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val), []);  // If value is not an array, add it to accumulator
console.log(flatten(arr)); // Output: [1, 2, 3, 4]

// 2) Write reduce code to reverse a string.

const reverseString = (str) => str.split('').reduce((rev, char) => char + rev, '');
console.log(reverseString("hello"));

// 3) Use reduce to count vowels in a string.

const countVowels = (str) => {
  const vowels = 'aeiouAEIOU';
  return str.split('').reduce((count, char) => 
    vowels.includes(char) ? count + 1 : count, 0);
}
console.log(countVowels("Hello World"));

// 4) Implement reduce to group items by the first letter of name: const names = ["Alice", "Bob", "Charlie", "Anna"];

const names = ["Alice", "Bob", "Charlie", "Anna"];
const groupByFirstLetter = (arr) => arr.reduce((acc, name) => {
  const firstLetter = name[0].toUpperCase();
  if (!acc[firstLetter]) acc[firstLetter] = [];
  acc[firstLetter].push(name);
  return acc;
}
, {});
console.log(groupByFirstLetter(names));

// (3) Promises & async/await
// 1) Chain promises to run in sequence (first API, then second, then third).

const fetchData = (url) => new Promise((resolve) => {
  setTimeout(() => resolve(`Data from ${url}`), 1000);
});

fetchData('API 1')
    .then(data1 => {    
        console.log(data1);
        return fetchData('API 2');
    })
    .then(data2 => {    
        console.log(data2);
        return fetchData('API 3');
    })
    .then(data3 => {    
        console.log(data3);
    });

// 2) Convert this promise chain into async/await: fetchData().then(res => process(res)).then(final => console.log(final)).catch(err => console.error(err));

const process = (data) => new Promise((resolve) => {
  setTimeout(() => resolve(`Processed ${data}`), 1000);
});
const fetchDataAsync = async () => {
  try {
    const res = await fetchData('API');
    const final = await process(res);
    console.log(final);
  } catch (err) {
    console.error(err);
  }
}
fetchDataAsync();

// 3) Implement a delay(ms) function using Promises/async.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const runDelay = async () => {
  console.log("Waiting...");
  await delay(2000);
  console.log("Done waiting!");
}
runDelay();

// 4) Write code to retry fetching an API up to 3 times if it fails.

const fetchWithRetry = async (url, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const data = await fetchData(url);
      return data;
    } catch (err) {
      if (i === retries - 1) throw err;
    }
  }
}

fetchWithRetry('Unreliable API')
  .then(data => console.log(data))
  .catch(err => console.error('Failed after retries', err));

// 5) Simulate Promise.all() manually using async/await.

const promiseAll = async (promises) => {
  const results = [];
    for (const p of promises) {
        results.push(await p);
    }
    return results;
}
const promises = [fetchData('API 1'), fetchData('API 2'), fetchData('API 3')];
promiseAll(promises).then(results => console.log(results));

// (5) Template Literals
// 1) Write a template literal to generate an HTML table from an array of objects.

const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 }
];
const generateTable = (data) => {
  const rows = data.map(user => `<tr><td>${user.name}</td><td>${user.age}</td></tr>`).join('');
  return `<table><tr><th>Name</th><th>Age</th></tr>${rows}</table>`;
}
console.log(generateTable(users));

// 2) Create a tagged template that censors bad words: badWords`This code is stupid and boring`

const badWords = (strings, ...values) => {
  const censor = (word) => '****';
  const badWordList = ['stupid', 'boring'];
  return strings.reduce((result, str, i) =>
    result + str + (i < values.length ? (badWordList.includes(values[i]) ? censor(values[i]) : values[i]) : ''), '');
}
console.log(badWords`This code is stupid and boring`); 

// 3) Write a template literal that highlights variables inside a string with *: const name = "Alice"; console.log(`Hello *${name}*`);

const name = "Alice";
console.log(`Hello *${name}*`);

// (6) Classes and Inheritance
// 1) Write a class Rectangle with methods area() and perimeter(). Extend it with Square.

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
  perimeter() {
    return 2 * (this.width + this.height);
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }
}
const rect = new Rectangle(4, 5);
console.log(rect.area(), rect.perimeter());
const square = new Square(4);
console.log(square.area(), square.perimeter());

// 2) Implement method overriding: class Animal { speak() { console.log("Generic sound"); } } class Dog extends Animal { speak() { console.log("Bark"); } }

class Animal {
  speak() {
    console.log("Generic sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Bark");
  }
}
const animal = new Animal();
animal.speak();
const dog = new Dog();
dog.speak();

// 3) Write a class with a private field and a method to update it.

class Counter {
  #count = 0; // Private field
  increment() {
    this.#count++;
    return this.#count;
  }
  getCount() {
    return this.#count;
  }
}
const counterInstance = new Counter();
console.log(counterInstance.increment());
console.log(counterInstance.getCount());

//4) Create a BankAccount class with deposit, withdraw, and balance check using encapsulation.

class BankAccount {
  #balance = 0; // Private field
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
    return this.#balance;
  }
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) this.#balance -= amount;
    return this.#balance;
  }
  getBalance() {
    return this.#balance;
  }
}
const account = new BankAccount();
console.log(account.deposit(100));
console.log(account.withdraw(30));
console.log(account.getBalance());

// 5) Extend the built-in Array class to create a CustomArray with a method first().

class CustomArray extends Array {
  first() {
    return this[0];
  }
}
const customArr = new CustomArray(1, 2, 3, 4);
console.log(customArr.first());
console.log(generateTable(users));
