/// ======== Object Orient Programming ( OOP ) ========

// === Object ===

// "this"

// In a method, this refers to the owner object.

// In a simple function (not in strict mode), this refers to the global object.

// In an arrow function, this is inherited from the surrounding scope.

// const person = {
//   name: "Subin",
//   add: "Kathmandu",
//   bio() {
//     return `Hey I am ${this.name} and I live in ${this.add}.`;
//   },
// };

// console.log(person.bio());

// =====================================================================

// === Factory Function ===

// function aboutPerson(name, add) {
//   return {
//     name,
//     add,
//     bio() {
//       return `Hey I am ${this.name} and I live in ${this.add}.`;
//     },
//   };
// }

// const subinObj = aboutPerson("Subin", "Kathmandu");

// const samObj = aboutPerson("Sam", "UK");

// console.log(subinObj.bio());
// console.log(samObj.bio());

// =====================================================================

// === Constructor Functions ===

// function AboutPerson(name, add) {
//   ((this.name = name), (this.add = add));
// }

// AboutPerson.prototype.bio = function () {
//   return `Hey I am ${this.name} and I live in ${this.add}`;
// };

// const subinObj = new AboutPerson("Subin", "Kathmandu");

// console.log(subinObj);
// console.log(subinObj.bio());

// =====================================================================

// === Class-based Functions ===

// class Person {
//   constructor(name, add) {
//     this.name = name;
//     this.add = add;
//   }

//   bio() {
//     return `I am ${this.name} and I live in ${this.add}`;
//   }

//   nameUpper() {
//     this.name = this.name.toUpperCase();
//   }
// }

// const subinObj = new Person("Subin", "Kathmandu");

// console.log(subinObj);
// subinObj.nameUpper();
// console.log(subinObj.bio());
