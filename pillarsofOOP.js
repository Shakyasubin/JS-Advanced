/// ======== Four Pillars of Object Orient Programming ( OOP ) ========

// == Procedural Programming == (Example)
const subinObj = {
  name: "Subin",
  add: "Nayabazar",
  dob: "1991-12-17",
};

// function bio(p) {
//   return `This is ${p.name}, I am from ${p.add} and I am ${getAge(p.dob)} years old.`;
// }

// function getAge(dob) {
//   return new Date().getFullYear() - new Date(dob).getFullYear();
// }

// function birthDay(p) {
//   return `Happy Birthday ${p.name}! Now you are ${getAge(p.dob) + 1} years old!`;
// }

// console.log(bio(subinObj));
// console.log(birthDay(subinObj));

// =============================================

// === Encapsulation ===

// class Person {
//   constructor(obj) {
//     this.name = obj.name;
//     this.add = obj.add;
//     this.dob = obj.dob;
//   }

// bio() {
//   return `This is ${this.name}, I am from ${this.add} and I am ${this.getAge(this.dob)} years old.`;
// }

// getAge() {
//   return new Date().getFullYear() - new Date(this.dob).getFullYear();
// }

// birthDay() {
//   return `Happy Birthday ${this.name}! Now you are ${this.#getAge(this.dob) + 1} years old!`;
// }
// }

// const subinInfo = new Person(subinObj);

// console.log(subinInfo.bio());
// console.log(subinInfo.birthDay());

// ==================================================================

// === Abstraction ===

// #parameter (making a property private or not editable)

// class Person {
//   constructor(obj) {
//     this.name = obj.name;
//     this.add = obj.add;
//     this.dob = obj.dob;
//   }

//   bio() {
//     return `This is ${this.name}, I am from ${this.add} and I am ${this.#getAge(this.dob)} years old.`;
//   }

//   #getAge() {
//     return new Date().getFullYear() - new Date(this.dob).getFullYear();
//   }

//   birthDay() {
//     return `Happy Birthday ${this.name}! Now you are ${this.#getAge(this.dob) + 1} years old!`;
//   }
// }

// const subinInfo = new Person(subinObj);

// console.log(subinInfo.birthDay());

// ==================================================================

// === Abstraction #1===

// class Living {
//   constructor(name, add) {
//     this.name = name;
//     this.add = add;
//     if (new.target === Living) {
//       throw new Error("Cannot instantiate an abstract class directly");
//     }
//   }

//   bio() {
//     return `This is ${this.name}, I am from ${this.add}.`;
//   }
// }

// class Person extends Living {
//   constructor(obj) {
//     // super // method to pass the data from child class to parent
//     super(obj.name, obj.add);
//     this.career = obj.career;
//   }

//   job() {
//     return `I work as a ${this.career}.`;
//   }
// }

// const p1 = {
//   name: "Subin",
//   add: "Nayabazar",
//   career: "Soft. Engineer",
// };

// const p1Info = new Person(p1);

// console.log(p1Info.bio());

// const p1Obj = new Living("Subin", "Nayabazar");

// console.log(p1Obj.bio());

// ==================================================================

// === Inheritance ===

// class Living {
//   constructor(name, add) {
//     this.name = name;
//     this.add = add;
//   }

//   bio() {
//     return `This is ${this.name}, I am from ${this.add}.`;
//   }
// }

// class Person extends Living {
//   constructor(obj) {
//     // super // method to pass the data from child class to parent
//     super(obj.name, obj.add);
//     this.career = obj.career;
//   }

//   job() {
//     return `I work as a ${this.career}.`;
//   }
// }

// const p1 = {
//   name: "Subin",
//   add: "Nayabazar",
//   career: "Soft. Engineer",
// };

// const p2 = {
//   name: "Sam",
//   add: "Dhalko",
//   career: "Civil Engineer",
// };

// const p3 = {
//   name: "Spike",
//   add: "Khusibu",
//   career: "Doctor",
// };

// const p1Info = new Person(p1);

// console.log(p1Info.job());

// class Animal extends Living {
//   constructor(obj) {
//     super(obj.name, obj.add);
//     this.strength = obj.strength;
//   }

//   pow() {
//     return `${this.name} can ${this.strength}.`;
//   }
// }

// const monkey1 = {
//   name: "Monkey",
//   add: "Dhalko",
//   strength: "jump 10m between trees",
// };

// const animalInfo = new Animal(monkey1);

// console.log(animalInfo.pow());

// ==================================================================

// === Polymorphism ===

// class Living {
//   constructor(name, add) {
//     this.name = name;
//     this.add = add;
//   }

//   bio() {
//     return `This is ${this.name}, I am from ${this.add}.`;
//   }
// }

// class Person extends Living {
//   constructor(obj) {
//     // super // method to pass the data from child class to parent
//     super(obj.name, obj.add);
//     this.career = obj.career;
//   }

//   job() {
//     return `I work as a ${this.career}.`;
//   }
// }

// class Student extends Person {
//   constructor(s1) {
//     super(s1);
//   }

//   job() {
//     return `Currently I am ${this.career}`;
//   }
// }

// const s1 = {
//   name: "Sam",
//   add: "USA",
//   career: "Studying BIT",
// };

// const s1Info = new Student(s1);

// console.log(s1Info.job());

// const p1 = {
//   name: "Subin",
//   add: "Nayabazar",
//   career: "Soft. Engineer",
// };

// const p2 = {
//   name: "Sam",
//   add: "Dhalko",
//   career: "Civil Engineer",
// };

// const p3 = {
//   name: "Spike",
//   add: "Khusibu",
//   career: "Doctor",
// };

// const p1Info = new Person(p1);

// console.log(p1Info.job());

// ==================================================================
