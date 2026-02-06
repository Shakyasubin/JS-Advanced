// var globalVar = "Global";

// function outerFunctionScope() {
//   var outerFuncVar = "Outer";

//   function innerFuncScope() {
//     var innerFuncVar = "Inner";

//     console.log(innerFuncVar);
//     console.log(outerFuncVar);
//     console.log(globalVar);
//   }
//   innerFuncScope();
// }

// outerFunctionScope();

// === Hoisting ===

// == Moving variables or function declarations to the top of their context
// == How and where you create a variable determine the hoisting

// function f() {
//   let a = "a";

//   if (true) {
//     let a = "zzz";
//     console.log(a);
//   }
//   console.log(a);
// }

// f();

// === Closure ===

// == Allowing a function to remember and access its lexical scope even when its's execution outside it's original scope
// == A function inside a function can have access to the variable defined in the parent function even when the parent function has finished executing

// function f() {
//   let counter = 0;
//   return function () {
//     return counter++;
//   };
// }

// const v1 = f();

// console.log(v1());
// console.log(v1());
// console.log(v1());
// console.log(v1());
// console.log(v1());
// console.log(v1());

// let counter = 0;

// for (let i = 0; i < 5; i++) {
//   function print() {
//     console.log(i + " but counter is " + counter++);
//   }
//   print();
// }
