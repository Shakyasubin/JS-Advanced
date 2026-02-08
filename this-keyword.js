/// ======== "This" Keyword ========

// == "This" keyword represents an object where it is used. "This" will refer to the object of the property it is executed.

// === Global Context ===

// console.log(window, this);

// === Regular Functions ===

// function f() {
//   console.log(this);
// }

// f();

// === Method Calls ===

// const obj = {
//   name: "Subin",
//   bio() {
//     console.log(this);
//     console.log(this.name);
//   },
// };

// obj.bio();

// === Constructor Functions ===

// function Person(name) {
//   console.log(this);
//   this.name = name;
// }

// const person = new Person("Subin");
// console.log(person.name);

// === Arrow Functions ===

// const obj = {
//   name: "Subin",
//   bio: () => {
//     console.log(this);
//     console.log(this.name);
//   },
// };

// obj.bio();
