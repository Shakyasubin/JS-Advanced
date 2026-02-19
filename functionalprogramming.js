/// ======== Functional Programming ========

// === Separation of concerns ===

// ==============================================================

// === Immutable Data ===

// Object.freeze({})

// const person = Object.freeze({
//   name: "Subin",
//   career: "Soft. Engineer",
// });

// person.name = "Spike";

// console.log(person);

// ==============================================================

// === Pure Function ===

// Example (Pure Function)
// const add = (a, b) => {
//   return a + b;
// };

// console.log(add(2, 4));

// Example (Impure Function)

// const add = (a, b) => {
//   total = a + b;
//   return total;
// };

// console.log(add(2, 4));

// ==============================================================

// === First Class and High Order Functions ===

// Any functions that takes function as an argument or return the functions

// Eg. [].map(()=>{}) // map is considered as a first class or high order function

// const add = (a, b) => {
//   return a + b;
// };

// const subs = (a, b) => {
//   return a - b;
// };

// const multiSqr = (val, exponent) => {
//   return Math.pow(val, exponent);
// };

// const calculator = (func, x, y) => {
//   return func(x, y);
// };

// const calc2 = (a, b) => {
//   const ttl = a + b;

//   const multSqr = (exponent) => {
//     return Math.pow(ttl, exponent);
//   };
//   return multSqr;
// };

// const total = calc2(2, 3);
// const data = total(2);

// Shorthand
// const data = calc2(2, 3)(2); // multiSqr returns as a function expecting a value

// const result = calculator(add, 2, 3);
// const result = calculator(subs, 12, 3);

// console.log(data);
// console.log(result);

// ==============================================================

// === Function Composition ===

// const add = (a, b) => {
//   return a + b;
// };

// const multiSqr = (val, exponent) => {
//   return Math.pow(val, exponent);
// };

// // const calc3 = (a, b, c) => {
// //   return multiSqr(add(a, b), c);
// // };

// // == Shorthand ==
// const calc3 = (a, b, c) => multiSqr(add(a, b), c);

// console.log(calc3(2, 4, 2));

// ==============================================================

// === Recursion ===

// A function that calls itself from within

// let i = 0;
// const counter = () => {
//   console.log(i++);
//   counter();
// };

// console.log(counter());

// const nums = [23, 3453, 645, 756, 75];

// let sum = 0;

// const totaling = (nums) => {
//   sum += nums.pop();
//   if (!nums.length) {
//     return sum;
//   }
//   return totaling(nums);
// };

// console.log(totaling(nums));

// ==============================================================

// === Immutable Data ===

// ==============================================================

// === Immutable Data ===

// ==============================================================
