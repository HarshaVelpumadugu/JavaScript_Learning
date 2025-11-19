'use strict';
//OOP is a programming paradigm based on concept of objects
//we use objects to describe the real world or abstract features
//object may contain data(properties) and code(methods)
//Objects are building blocks of applications, and interact with one another.
//Interactions happen through the public Interface(API):methods that the code outside of object can access and use to communicate with the object
//class is like a blueprint from which objects are created
//Instance is the objects created from the class
//Abstraction is ignoring or hiding details that don't matter and showing only imp parts to the user
//Encapsulation: Keeping properties and methods private inside the class, so they are not accessible from outside the class.Some methods can be exposed as a public interface(API).
//Inheritance: Making all properties and methods of a certain class available to a child class, forming a hierarchial relationship between classes.This allows us to
//reuse common logic and to model real-world relationships.
//polymorphism: A child class can overwrite a method it inherited from a parent class.
//Objects(instances) are instantiated from a class, which functions like a blueprint
//In Js Objects are linked to a prototype object
//The prototype contains methods that are accessible to all objects linked to that prototype. It is called prototypal inheritance /Delegation. It is basically a instance inheriting from a class
//Ex:Array.prototype is the prototype of all array objects we create in Javascript. Therefore all arrays have access to map object
//Implementing Prototypal inheritance in JavaScript: Constructor Functions ES6 classes Object.create()

//Constructor Functions is used to build objects from a function. It doesn't work for arrow functions as it doesn't contains this keyword
// const Person = function (firstName, birthYear) {
//   this.firstName = firstName;
//   this.birthYear = birthYear;
// };
// const harsha = new Person('Harsha', 2003);
// const kohli = new Person('King', 2018);
// console.log(kohli); //Person {firstName: 'King', birthYear: 2018}
// console.log(harsha); //Person {firstName: 'Harsha', birthYear: 2003}
// console.log(harsha instanceof Person); //true
//1. New {} is created
//2. function is called this={}
//3.{} linked to prototype(__proto__)
//4.function automatically return {}

//Prototype
//console.log(Person.prototype);
//Person.prototype is not acutally prototype of Person, but objects created by person
// Person.prototype.calcAge = function () {
//   console.log(2025 - this.birthYear); //this keyword is set to object calling method
// };
// harsha.calcAge(); //22

//static methods are not available on instances and they are not added in .prototype property
// Person.hey = function () {
//   console.log('Hey! there');
// };
// Person.hey(); //Hey! there

//In JavaScript, a prototype is a special object that is used to share properties and methods across instances of a particular type.
// Every JavaScript object has a prototype, which acts as a blueprint from which the object inherits properties and behaviors.
// This saves memory, as methods are shared and not redefined per instance.

//when you create a object using new person the js sets harsha.__proto__ = Person.prototype
//harsha → Person.prototype → Object.prototype → null
//The prototype of person.prototype is object.prototype
//The prototype of object.prototype is null.
//Person.prototype.isPrototypeOf(harsha) It checks It checks whether harsha's prototype chain includes Person.prototype
//The prototype chain is a series of linked objects used to resolve property and method lookups.
// If a property is not found on an object, JavaScript automatically looks for it on the object's prototype,
// and continues this process up the chain until it finds the property or reaches the end (null).
//We can also set properties on prototype

// Person.prototype.species = 'Homo sapiens';
// console.log(harsha.hasOwnProperty('firstName')); //true
// console.log(harsha.hasOwnProperty('species')); //false

// console.log(harsha.__proto__);
// console.log(Person.prototype === harsha.__proto__); //true
// console.log(Person.prototype.isPrototypeOf(harsha)); //true
// console.log(Person.prototype.isPrototypeOf(Person)); //false

// const arr = [1, 3, 5, 7];
// console.log(arr.__proto__ === Array.prototype); //true
//Functions are also objects1
//ES6 class
//class expression
// const PersoncCL=class{

// }

//class declaration
// class PersonCl {
//   constructor(firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
//   }
//   calcAge() {
//     console.log(2025 - this.birthYear); //Methods will be added to .prototype property
//   }
//   greet() {
//     console.log(`Hey ! this ${this.firstName}`);
//   }
//   get age() {
//     return 2025 - this.birthYear;
//   }
//   set age(val) {
//     this.birthYear = val;
//   }
//   //static method
//   static hey() {
//     console.log('Hey! there');
//   }
// }
//PersonCl.hey(); // Hey! there

// const jessica = new PersonCl('jessica', 2003);
// console.log(jessica); //PersonCl {firstName: 'jessica', birthYear: 2003}
// jessica.calcAge(); //22
// console.log(jessica.age); //22
// jessica.age = 2000;
// console.log(jessica); //PersonCl {firstName: 'jessica', birthYear: 2000}

// console.log(PersonCl.prototype === jessica.__proto__); //true
// PersonCl.prototype.greet = function () {
//   console.log(`Hey ! this ${this.firstName}`);
// };
// jessica.greet(); //Hey ! this jessica

//1.classes are not hoisted
//2.classes are first-class citizens
//3.classes are executed in strict mode

//Setters and Getters
// const account = {
//   owner: 'Harsha',
//   movements: [200, 52, 420],
//   get latest() {
//     return this.movements.slice(-1).pop();
//   },
//   set latest(mov) {
//     this.movements.push(mov);
//   },
// };
// console.log(account.latest); //420
// account.latest = 50;
// console.log(account.movements); //[200, 52, 420, 50]

//object.create()
// const PersonProto = {
//   calcAge() {
//     console.log(2025 - this.birthYear);
//   },
//   init(firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
//   },
// };
// const bhavan = Object.create(PersonProto);
// console.log(bhavan); //{} is linked to PersonProto
// bhavan.name = 'Bhavan';
// bhavan.birthYear = 2003;
// console.log(bhavan); //{name: 'Bhavan', birthYear: 2003}
// bhavan.calcAge(); //22
// //Object.create() is a built-in JavaScript method that creates a new object and sets its prototype to the specified object.
// //new operator is used in constructor functions or classes it automatically sets the prototype of instances to the constructors prototype property
// console.log(bhavan.__proto__); //{calcAge: ƒ}
// const sara = Object.create(PersonProto);
// sara.init('Sara', 1989);
// sara.calcAge(); //36

//Inheritance between classes
// const Person = function (firstName, birthYear) {
//   this.firstName = firstName;
//   this.birthYear = birthYear;
// };
// Person.prototype.calcAge = function () {
//   console.log(2025 - this.birthYear);
// };
// const Student = function (firstName, birthYear, course) {
//   Person.call(this, firstName, birthYear);
//   this.course = course;
// };
// Student.prototype = Object.create(Person.prototype); //To inherit methods on Person.prototype, you must also set the prototype chain like this
// console.log(Student.prototype); //This returns a {}
// Student.prototype.introduce = function () {
//   console.log(`My name is ${this.firstName} and i study ${this.course}`);
// };
// Student.prototype.name = function () {
//   console.log(`Hey This is ${this.firstName}`);
// };

// const mike = new Student('Mike', 2025, 'CS');
// mike.introduce(); //My name is Mike and i study CS
// mike.calcAge(); // 0
// mike.name(); //Hey This is Mike

// console.log(mike instanceof Student); //true
// console.log(mike instanceof Person); //true we are linking person prototype to student prototype
// Student.prototype.constructor = Student;
// console.dir(Student.prototype.constructor);
// console.log(mike);
// //Prototype chain looks like this:mike--> Student.prototype--> Person.prototype-->null.

// class PersonCl {
//   constructor(firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
//   }
//   //instance methods
//   calcAge() {
//     console.log(2025 - this.birthYear); //Methods will be added to .prototype property
//   }
//   greet() {
//     console.log(`Hey! this ${this.firstName}`);
//   }
//   get age() {
//     return 2025 - this.birthYear;
//   }
//   set age(val) {
//     this.birthYear = val;
//   }
//   //static method
//   static hey() {
//     console.log('Hey! there');
//   }
// }
//extends keyword sets the prototype chain
// class StudentCl extends PersonCl {
//   constructor(fullName, birthYear, course) {
//     super(fullName, birthYear); //invoking parent class constructor
//     this.course = course;
//   }
//   introduce() {
//     console.log(`My name is ${this.firstName} and i study ${this.course}`);
//   }
//   //overriding
//   calcAge() {
//     console.log(`I am ${2025 - this.birthYear} old`);
//   }
// }
// const marath = new StudentCl('martha', 2003, 'ECE');
// console.log(marath); //StudentCl {firstName: 'martha', birthYear: 2003, course: 'ECE'}
// marath.introduce(); //My name is martha and i study ECE
//marath.calcAge(); //22
//marath.calcAge(); //I am 22 old
//student → StudentCl.prototype → PersonCl.prototype → Object.prototype → null
//It is the default, built-in prototype object provided by JavaScript that contains methods all objects inherit, such as:
//toString(),hasOwnProperty() and isPrototypeOf().

//Inheritance between classes: Object.create()
// const PersonProto = {
//   calcAge() {
//     console.log(2025 - this.birthYear);
//   },
//   init(firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
//   },
// };
// const steven = Object.create(PersonProto); //
// steven.init('steven', 2003);
// steven.calcAge(); //22
// console.log(steven); //{firstName: 'steven', birthYear: 2003}
// const StudentProto = Object.create(PersonProto); //PersonProto will become a prototype of studentProto (studentProto --> PersonProto).
// StudentProto.init = function (firstName, birthYear, course) {
//   PersonProto.init.call(this, firstName, birthYear);
//   this.course = course;
// };
// const har = Object.create(StudentProto); //StudentProto will become a prototype of har (har -->StudentProto -->PersonProto).
// har.init('Harsha', 2003);
// har.calcAge(); // 22
// har.init('Harsha', 2003, 'EEE'); //{firstName: 'Harsha', birthYear: 2003, course: 'EEE'}
// console.log(har); //{firstName: 'Harsha', birthYear: 2003}

//Encapsulation: Private class fields and methods
// class Account {
//   locale = navigator.language;
//   bank = 'bankist'; //These fields are same on all instances
//   #movements = []; //movements array is protected this is private field
//   #pin;
//   constructor(owner, currency, pin) {
//     this.owner = owner;
//     this.currency = currency;
//     this.#pin = pin;
//   }
//   deposit(val) {
//     this.#movements.push(val);
//     return this;
//   }
//   withdraw(val) {
//     this.deposit(-val);
//     return this;
//   }
//   #getMovements() {
//     //Private method
//     return this.#movements;
//   }
//   balance() {
//     let sum = 0;
//     for (let i = 0; i < this.#movements.length; i++) {
//       sum += this.#movements[i];
//     }
//     console.log(sum); //200
//   }
//   //static methods are only available on class not on instances
//   static test() {
//     console.log('True');
//   }
// }
// const acc = new Account('Harsha', 'INR', 45000);
// acc.deposit(400).withdraw(100).withdraw(100).balance(); //200;
