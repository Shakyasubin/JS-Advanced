/// ======== Functional Programming ========

// === Separation of concerns ===

// ==============================================================

// === Immutable Data ===

// Freezing the data

// Syntax-:
// const objectName = Object.freeze(data);

// const person = Object.freeze({
//   name: "Spike",
//   career: "Soft. Eng.",
// });

// person.name = "Sam"; // The data will not be changed since it has been freezed

// console.log(person);

// ==============================================================

// === Pure Function ===

// Functions that returns the same output based on the provided data, and will not affect memory or I/O.

// Example-:
// const add = (a, b) => {
//   return a + b;
// };

// console.log(add(5, 6));

// Impure Function

// let total = 0;

// const add = (a, b) => {
//   total = a + b;
//   return total; // This affects the memory
// };

// console.log(add(5, 6));

// ==============================================================

// === First Class and High Order Functions ===

// Any functions that take function as an arguments or return a function

// const add = (a, b) => {
//   return a + b;
// };

// const subtract = (a, b) => {
//   return a - b;
// };

// const calculator = (func, x, y) => {
//   return func(x, y);
// };

// const result = calculator(subtract, 2, 3);

// console.log(result);

// const calc2 = (a, b) => {
//   const ttl = a + b;

//   const multiSqr = (exponent) => {
//     return Math.pow(ttl, exponent);
//   };

//   return multiSqr;
// };

// const data = calc2(2, 3)(2); // (2, 3) = (a, b), (2) = exponent

// console.log(data);

// ==============================================================

// === Function Composition ===

// const add = (a, b) => {
//   return a + b;
// };

// const multiSqr = (val, exponent) => {
//   return Math.pow(val, exponent);
// };

// const calc3 = (a, b, c) => multiSqr(add(a, b), c); // Function Composition Method

// console.log(calc3(2, 4, 2));

// ==============================================================

// === Recursion ===

// Function that calls itself from within

// let i = 0;

// const counter = () => {
//   console.log(i++);
//   if (i === 10) {
//     return;
//   }
//   counter();
// };

// counter();
// console.log(i);

// let sum = 0;
// const totaling = (nums) => {
//   sum += nums.pop();

//   if (!nums.length) {
//     return sum;
//   }

//   return totaling(nums);
// };

// const nums = [23, 3453, 645, 756, 75];

// console.log(totaling(nums));

// ==============================================================
