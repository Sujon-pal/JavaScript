// 🔰 1. Creating Arrays

// Using array literal (most common way)
let fruits = ["Apple", "Banana", "Orange"]; // An array of strings

// Using Array constructor
let numbers = new Array(1, 2, 3, 4, 5); // Creates an array with given elements

// Empty array
let emptyArray = []; // No elements inside

console.log(fruits); // ["Apple", "Banana", "Orange"]
console.log(numbers); // [1, 2, 3, 4, 5]
console.log(emptyArray); // []

// 🔰 2. Checking type of Array

console.log(typeof fruits); // object
console.log(Array.isArray([fruits])); // true

// 🔰 3. Accessing Array Elements

console.log(fruits[1]); //Banana
console.log(fruits[6]); //undefined
console.log(fruits[fruits.length - 1]); // "Orange" (Last element)

//🔰 4. Adding Elements
console.log('🔰 4. Adding Elements');
let numbers1 = [1, 2, 3];
numbers1.push(4);      // Add at end
numbers1.unshift(0);   // Add at start
numbers1.splice(2, 0, 1.5); // Insert at position 2
console.log(numbers1); // [0, 1, 1.5, 2, 3, 4]
numbers1[6] = 67;
console.log(numbers1); // [0, 1, 1.5, 2, 3, 4]

//🔰 5. Removing Elements
console.log('🔰 5. Removing Elements');
let arr = [0, 1, 1.5, 2, 3, 4];
arr.pop(); // Remove last
arr.shift(); // Remove first
console.log(arr); // [1, 1.5, 2, 3]
arr.splice(1, 1); // Remove 2 items starting at index 1
console.log(arr); // [1, 2, 3]

//🔰 6. Changing Elements

let animals = ["Cat", "Dog", "Elephant"];
console.log(animals[1]); // Dog
animals[1] = "Tiger"; // Change value
console.log(animals); // ["Cat", "Tiger", "Elephant"]

//🔰 7. Mixed Data Types

let mixedArray = ["Text", 100, true, { name: "Sujon" }, [1, 2, 3]];
console.log(mixedArray);
