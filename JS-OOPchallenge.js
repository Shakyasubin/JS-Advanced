/// ======== OOP Challenge ========

// Let's create a software to start, drive and stop the car.

// class Car {
//   constructor(model) {
//     this.model = model;
//     this.engineOn = false;
//   }

//   startEngine() {
//     if (this.engineOn === "on") {
//       console.log(`${this.model} engine is already running.`);
//     } else {
//       console.log(`${this.model} engine has started. Ready to drive`);
//       this.engineOn = "on";
//     }
//   }

//   // drive === true {Tesla engine is already running.}

//   drive() {
//     if (this.engineOn === "off") {
//       console.log("Please start the engine first!");
//     } else {
//       console.log(`${this.model} is moving now.`);
//     }
//   }

//   // drive()
//   // startengine === false{Please start the engine first.}
//   // startengine === true{Tesla is moving now.}

//   stopEngine() {
//     if (this.engineOn === "off") {
//       console.log(`${this.model} engine is not running.`);
//     } else {
//       console.log(`${this.model} engine has stopped.`);
//     }
//   }
//   // stopEngine()
//   // startEngine === false{Tesla engine is not running.}
//   // drive === true{Tesla engine has stopped.}
// }

// const myCar = new Car("Tesla");

// // myCar.startEngine();
// // myCar.drive();
// // myCar.stopEngine();

// // console.log(myCar.startEngine());
// console.log(myCar.drive());
// console.log(myCar.stopEngine());

// === Solution from Mentor ===

// class Car {
//   constructor(model) {
//     this.model = model;
//     this.engineOn = false;
//   }

//   startEngine() {
//     if (!this.engineOn) {
//       this.engineOn = true;
//       console.log(`${this.model} engine started. Ready to drive!`);
//     } else {
//       console.log(`${this.model} engine is already running.`);
//     }
//   }

//   drive() {
//     if (this.engineOn) {
//       console.log(`${this.model} is now moving.`);
//     } else {
//       console.log(`Please start the engine first.`);
//     }
//   }

//   stopEngine() {
//     if (this.engineOn) {
//       this.engineOn = false;
//       console.log(`${this.model} engine stopped.`);
//     } else {
//       console.log(`${this.model} engine is not running.`);
//     }
//   }
// }

// // Example Usage:

// const myCar = new Car("Tesla");
// myCar.startEngine();
// myCar.drive();
// myCar.stopEngine();

// =========================================================
