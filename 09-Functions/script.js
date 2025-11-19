'use strict';
//Default Parameters
// const bookings = [];
// const createBooking = function (
//   flightNum,
//   numPassengers = 1,
//   price = 199 * numPassengers
// ) {
//   const booking = {
//     flightNum,
//     numPassengers,
//     price,
//   };
//   console.log(booking);
//   bookings.push(booking);
// };
// createBooking('LH123'); //{flightNum='LH123', numPassengers=1, price=199}
// createBooking('LH123', 2); //{flightNum='LH123', numPassengers=2, price=398}
// createBooking('LH123', undefined, 1000); //{flightNum: 'LH123', numPassengers: 1, price: 1000}

//how Passing arguments works: value vs reference
// const flight = 'LH234';
// const jonas = {
//   name: 'Harsha Velpumadugu',
//   passport: 23456789,
// };
// const checkIn = function (flightNum, passenger) {
//   flightNum = 'LH567';
//   //passenger.name = 'Mr.' + passenger.name;
//   passenger = { name: 'Mr.Harsha Velpumadugu' }; //Re assigning the object inside function it wont affect the outside object
//   if (passenger.passport === 23456789) {
//     alert('checked In');
//   } else {
//     alert('wrong password!');
//   }
// };
// checkIn(flight, jonas);
// console.log(flight); //LH234
// console.log(jonas); //Mr.Harsha Velpumadugu, 23456789 passenger points to same object as jonas so changes are reflected

// const newPassword = function (person) {
//   person.passport = Math.trunc(Math.random() * 100000);
// };
// newPassword(jonas);
// checkIn(flight, jonas);

//pass by value applies to non primitive data types like array,objects,functions. A reference to original object is passed

//First-class and Higher-order functions
//First-class in this functions are simply values
//Higher-order functions receives another function as argument that returns a new function or both
//const greet =()=> console.log('Hey Harsha!');
//btnOpen.addEventListener('click',greet);
//function count(){
//let cnt=0;
//return function(){
//    cnt++;
//};
//}
//Functions accepting callback functions
// const oneword = function (str) {
//   return str.replace(/ /g, '').toLowerCase();
// };
// const upperFirstWord = function (str) {
//   const [first, ...others] = str.split(' ');
//   return [first.toUpperCase(), ...others].join('');
// };
// const transformer = function (str, fn) {
//   console.log(`original string:${str}`); //original string:JavaScript is best language
//   console.log(`Transformed String:${fn(str)}`); // Transformed String:JAVASCRIPTisbestlanguage
// };
// transformer('JavaScript is best language', upperFirstWord);

// //Function returning functions
// const greet = function (greeting) {
//   return function (name) {
//     console.log(`${greeting} ${name}`);
//   };
// };
// const greeterHey = greet('Hey');
// greeterHey('Jonas');
// greeterHey('Harsha');

//bind method

const lufthansa = {
  airline: 'Lufthansa',
  iataCode: 'LH',
  bookings: [],
  // book: function() {}
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`
    );
    this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
  },
};
// lufthansa.book(239, 'Jonas Schmedtmann'); //Jonas Schmedtmann booked a seat on Lufthansa flight LH239
// lufthansa.book(635, 'John Smith'); //John Smith booked a seat on Lufthansa flight LH635

const eurowings = {
  airline: 'Eurowings',
  iataCode: 'EW',
  bookings: [],
};
//call method
// const book = lufthansa.book;
// book.call(eurowings, 123, 'Harsha'); //Harsha booked a seat on Eurowings flight EW123 this keyword is set to eurowings
// //apply method
// const flightData = ['789', 'Vardhan'];
// book.apply(eurowings, flightData); //Vardhan booked a seat on Eurowings flight EW789

//bind method
// const bookEW = book.bind(eurowings);
// bookEW('22', 'Velpumadugu'); //Velpumadugu booked a seat on Eurowings flight EW22`
//const bookEW22 = book.bind(eurowings, 22);
//bookEW22('Harsha'); //Harsha booked a seat on Eurowings flight EW22
//In eventhandler function the this keyword points to element on which it is attached to
// lufthansa.planes = 300;
// lufthansa.buyPlane = function () {
//   console.log(this);
//   this.planes++;
//   console.log(this.planes);
// };
// document
//   .querySelector('.buy')
//   .addEventListener('click', lufthansa.buyPlane.bind(lufthansa)); //every time we click on buy button value increases from 300.

// const addTax = (rate, value) => value + value * rate;
// console.log(addTax(0.1, 200));

// const addVAT = addTax.bind(null, 0.23);
// // addVAT = value => value + value * 0.23;

// console.log(addVAT(100));
// console.log(addVAT(23));

// const addTaxRate = function (rate) {
//   return function (value) {
//     return value + value * rate;
//   };
// };
// const addVAT2 = addTaxRate(0.23);
// console.log(addVAT2(100));
// console.log(addVAT2(23));
//call,apply,bind are used to set this value inside a function

//closures
//closure is created when a function is defined inside another function and accesses variables from outer function's scope even outer functions
//is executed
//As soon as execution context is popped from stack the variables are garbage collected
// const secureBooking = function () {
//   let passengerCount = 0;
//   return function () {
//     passengerCount++;
//     console.log(`${passengerCount} passengers`);
//   };
// };
// const booker = secureBooking();
// booker(); //1 passengers
// booker(); //2 passengers

// function outer() {
//   let x = 10;
//   return function inner() {
//     x++;
//     console.log(x);
//   };
// }
// const fn = outer();
// fn(); //11
// fn(); //12
//Closures happen when an inner function retains access to its outer function’s variables, even after the outer function has returned.
//They are made possible due to the lexical environment, scope chain, and the way JavaScript handles memory.
//Closures keep references alive — they don’t copy the values but keep access to the actual variables.
// outer is called:
// A new execution context is created for outer.
// x is defined with value 10.
// inner is created, and its lexical environment captures the scope where it was created — i.e., where x lives.
// outer returns inner:
// outer's execution context finishes, but its lexical environment (including x = 10) is still retained in memory because inner refers to it.
// fn = outer() stores inner:
// Now fn holds a reference to the inner function and its closed-over environment (x = 10).
// Calling fn() executes inner:
// JavaScript looks up the value of x through the closure scope chain.
// Even though outer has already returned, its variables are still accessible via closure.
