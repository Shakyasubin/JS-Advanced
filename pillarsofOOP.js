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

class Person {
  constructor(obj) {
    this.name = obj.name;
    this.add = obj.add;
    this.dob = obj.dob;
  }

  bio() {
    return `This is ${this.name}, I am from ${this.add} and I am ${this.getAge(this.dob)} years old.`;
  }

  getAge() {
    return new Date().getFullYear() - new Date(this.dob).getFullYear();
  }

  birthDay() {
    return `Happy Birthday ${this.name}! Now you are ${this.getAge(this.dob) + 1} years old!`;
  }
}

const subinInfo = new Person(subinObj);

console.log(subinInfo.bio());
console.log(subinInfo.birthDay());

// =============================================

// === Abstraction ===

// =============================================

// === Inheritance ===

// =============================================

// === Polymorphism ===

// =============================================
