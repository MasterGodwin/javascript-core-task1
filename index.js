// JavaScript Task Questions

// (1) Variables and Data Types

// 1. Declare a variable using var, let, and const and explain the difference in behavior.

var x = 10; // Function-scoped or globally-scoped
let y = 20; // Block-scoped
const z = 30; // Block-scoped and cannot be reassigned
console.log(x, y, z);  

// 2. Create a const object with properties: { name, age, role }. Try updating a property and adding a new property. What happens?

const person = { name: "Nesaraj Godwin", age: 22, role: "Junior Software Developer" };  // Initial object
person.age = 23;  
person.role = "Senior Software Developer"; 
person.city = "Chennai"; 
console.log(person);  

// 3. Write a program to check the data type of the following values using typeof:

let str = "Hello"; // string
let num = 100; // number
let bool = true; // boolean
let nul = null; // object 
let undef; // undefined
let arr = [1, 2, 3]; // object (array)

console.log(typeof str, typeof num, typeof bool, typeof nul, typeof undef, typeof arr);

// 4. variables & data types

var name = "Nesaraj Godwin"; // string
let age = 22;  // number
const isFresher = false; // boolean 

console.log("Name:", name, "Age:", age, "Is Fresher:", isFresher);
console.log("Data Types:", typeof name, typeof age, typeof isFresher);

// (2) Array Methods (map, filter, forEach)

// 1. Create an array of numbers [2, 4, 6, 8, 10].
// - Use map() to create a new array with numbers divided by 2.
//- Use filter() to return numbers greater than 5.
//- Use forEach() to print each element with a message "Element is X".

let numbers = [2, 4, 6, 8, 10]; // Initial array
let dividedByTwo = numbers.map(num => num / 2); // New array with numbers divided by 2
let greaterThanFive = numbers.filter(num => num > 5); // Numbers greater than 5
numbers.forEach(num => console.log(`Element is ${num}`));  
console.log("Divided by 2:", dividedByTwo);
console.log("Greater than 5:", greaterThanFive);

// 2. Given an array of names: ["John", "Peter", "Anna", "Mike", "Sara"]
// - Use filter() to get names with length greater than 4.
// - Use map() to convert all names to uppercase.

let names = ["John", "Peter", "Anna", "Mike", "Sara"]; // Initial array of names
let longNames = names.filter(name => name.length > 4); // function to get names with length greater than 4
let upperCaseNames = names.map(name => name.toUpperCase()); // Names in uppercase
console.log("Names with length > 4:", longNames);
console.log("Uppercase Names:", upperCaseNames);

// 3. Create an array of products with name and price. Example:
// const products = [
// { name: "Shoes", price: 1500 }, { name: "Shirt", price: 800 }, { name: "Watch", price: 2500 } ];
// - Use filter() to get products with price > 1000.
// - Use map() to return only product names.
// - Use forEach() to print "Product: [name], Price: [price]".

const products = [
  { name: "Shoes", price: 1500 },
  { name: "Shirt", price: 800 },
  { name: "Watch", price: 2500 }
]; // Initial array of products
let Products = products.filter(product => product.price > 1000); // function to get products with price > 1000
let productNames = products.map(product => product.name); // Array of product names
products.forEach(product => console.log(`Product: ${product.name}, Price: ${product.price}`));  // Print each product with name and price
console.log("Products with price > 1000:", Products);
console.log("Product Names:", productNames);

// (3) Operators

// 1. Write a program to demonstrate the difference between == and ===.
let c = 5; // number
let d = "5"; // string
console.log(c == d); // true (value comparison)
console.log(c === d); // false (value and type comparison)

// 2. Create two variables: a = 5, b = "5". Test with ==, ===, !=, and !==.

let a = 5;
let b = "5";
console.log(a == b); // true
console.log(a === b); // false
console.log(a != b); // false
console.log(a !== b); // true

// 3. Write a program using logical operators:
// - Check if a person’s age is between 18 and 60.
// - Check if a number is divisible by both 2 and 3.

let ages = 25; 
let number = 12; 
console.log(ages >= 18 && ages <= 60); // true if age is between 18 and 60    
console.log(number % 2 === 0 && number % 3 === 0); // true if number is divisible by both 2 and 3

// (4) Mini Challenges

// 1. Create an array [10, 20, 30, 40, 50].
// - Use map() to add 5 to each number.
// - Use filter() to get numbers less than 40.
// - Print the results.

let array = [10, 20, 30, 40, 50]; // Initial array  
let addedFive = array.map(num => num + 5); // New array with 5 added to each number 
let lessThanForty = array.filter(num => num < 40); // Numbers less than 40
console.log("Added 5:", addedFive);  
console.log("Numbers less than 40:", lessThanForty); 

// 2. Given student marks: [35, 55, 75, 90, 20, 66]
// - Use filter() to find students who passed (≥40).
// - Use map() to give grades:
// - A: ≥85 - B: ≥70 - C: ≥50 - D: ≥40 - F: <40

let marks = [35, 55, 75, 90, 20, 66]; // Initial array of marks
let passedStudents = marks.filter(mark => mark >= 40); // Students who passed
let grades = marks.map(mark => {
  if (mark >= 85) return 'A';
  if (mark >= 70) return 'B';
  if (mark >= 50) return 'C';
  if (mark >= 40) return 'D';
  return 'F';
}); // Grades based on marks
console.log("Passed Students:", passedStudents);
console.log("Grades:", grades);

// 3. Create an array of employee objects:
// const employees = [ { name: "Arun", salary: 25000 },
// { name: "Kavi", salary: 40000 }, { name: "Priya", salary: 30000 } ];
// - Use filter() to get employees with salary > 30000.
// - Use map() to increase each salary by 10%.
// - Use forEach() to print all employee names with their new salaries.

const employees = [
  { name: "Arun", salary: 25000 },
  { name: "Kavi", salary: 40000 },
  { name: "Priya", salary: 30000 }
]; // Initial array of employees
let highSalaryEmployees = employees.filter(emp => emp.salary > 30000); // Employees with salary > 30000
let increasedSalaries = employees.map(emp => ({ ...emp, salary: emp.salary * 1.1 })); // Salaries increased by 10%
employees.forEach(emp => console.log(`Employee: ${emp.name}, New Salary: ${emp.salary}`)); 
console.log("Employees with salary > 30000:", highSalaryEmployees);
console.log("Increased Salaries:", increasedSalaries);
// End of JavaScript Task Questions
