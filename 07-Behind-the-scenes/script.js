'use strict';
//Javascript is a high-level,prototype-based object oriented,multiparadigm,interpreted or just-in-time compiled,
//dynamic, single-threaded, garbage-collected programming language with first class functions and a non blocking
//event loop concurrency model

//High level: A compute program needs resources to do it's work.In the high level languages Developers doesn't need
//to manage resources manually.

//Garbage-collected:It is a alogrithm in javascript engine which automatically removes all the unused objects from the
//memory

//Interpreted or Just in Time Compiled:

//Multiparadigm:
//1.procedural programming
//2.object oriented programming
//3.functional programming

//prototype-based object-oriented

//First-class-functions: In a language with first-class functions,functions are simply treated
//as variables. we can pass them into other functions, and return them from functions

//Dynamic:Javascript is dynamically typed language. No data type definitions. Types become known at runtime

//single-thread and Non-blocking event loop:
//concurrency model: How the javascript engine handles multiple tasks happening at same time
//Javascript runs in one single thread. so it can do only one thing at a time

//sounds like it would block the single thread. However we want non blocking behaviour
//By using an event loop:takes long running tasks,executes them in background and puts them in main thread once they are finished

//Javascript engine is a program that executes the code. Every browser has it's own javascript engines
//ex: V8 engine
//Javascript engine contains call stack and heap
//call stack is where our code is executed using execution context. Heap is a unstructured memory pool which stores all the objects our
//code needs

//compilation:Entire code is converted into machine code at once, and written to binary file that can be executed by a computer
//Interpretation: Interpreter runs through the source code and executes it line by line

//JIT-compiler: Entire code is converted into machine code all at once, then executed immediately
//Javascript RunTime: It is a container that contains all javascript related stuff that we need
//It includes: JS engine, WEB APIs:functionalities provided to the engine and browser provides it.
//call back queue:It is a datastructure that contains all callback functions to be executed
//Event loop takes functions from call back queue and place it in callstack so that functions can be executed
//Event loop is needed for non-blocking concurrency model

//parsing (AST)---> compilation ---> Execution
//Parsing
//The JS engine reads the code line by line. Converts source code into an Abstract syntax Tree(AST).
//It checks for syntax errors and builds tree structure representing code logic

//Compilation
//The AST is passed to interpreter and compiler
//code is converted to byte code / machine code.
//In compilation JS engine allocates memory for variables, hoisting occurs here, Creates Execution contexts, Sets up the Scope chain and this.

//Execution
//In Execution the engine runs the byte/machine code.
//It manages call Stack and heap.
//In the execution global execution context is created(for top-level code i.e, not inside a function)
//Execution context is a environment in which a piece of javascript code is executed. Stores all the necessary
//information for some code to be executed.
//Exection of top level code ---> Execution of functions and waiting for callbacks
//For each function call, a new execution context is created all together make the call stack
//Inside execution context:
//1.Variable Environment:1.let,const and var declarations 2.Functions 3.arguments object: Array of passed arguments.Available in all regular functions
//2.Scope Chain:A chain of lexical environments from inner to outer
//3.this keyword: In global context In browser: this -> window In Strict Mode: this-> undefined In Object method calls: this-> the object that is called

//Arrow functions doesn't have this keyword and arguments object
//call stack is a place where execution contexts get stacked on top of each other, to keep track of where we are in the execution. It follows LIFO principle

//Scope and Scope Chain
//Scoping:how our program's variables are organized and accessed by the Javascript engine.
//Scope: space or environment in which certain variable is declared. There is global scope,function scope, and block Scope;
//Scope of variable: Region of our code where a certain variable can be accessed.

//Global Scope: Variables declared out of any function. These are accessible everywhere.
//Function Scope: Variables are accessible only inside function. It is also called as local scope.
//when we try to access the variable inside function from outside of function it gives reference error.
//Block Scope:Variables are accessible only inside block. It applies to only Let and const variables. Functions are also block scoped in strict mode;

//A Lexical Environment is a structure that holds:
//Variable Environment: All variable/function declarations in the current scope.
//Reference to the outer (parent) Lexical Environment: This forms a scope chain.
//Each time a function is called, a new Lexical Environment is created.
//EX:function outer() {
//   let a = 10;
//   function inner() {
//     let b = 20;
//     console.log(a + b);
//   }
//   inner();
// }
//
// When outer is called, a Lexical Environment is created with:
// a: 10
// inner: <function>

// When inner is called:
// A new Lexical Environment is created:
// b: 20
// And it can access outer’s Lexical Environment to get a.

// Global Lexical Environment
//    ↑
// outer() Lexical Environment
//    ↑
// inner() Lexical Environment

//If a variable isn’t found in the current environment, JS looks up the chain until it reaches the global scope.
//Because JavaScript uses lexical scoping, meaning:
//A function’s scope is determined by where it is written in the code, not where it is called.
//Closures are possible because functions remember the Lexical Environment in which they were created.
// function makeCounter() {
//   let count = 0;
//   return function () {
//     count++;
//     console.log(count);
//   };
// }
// const counter = makeCounter();
// counter(); // 1
// counter(); // 2

// Lexical Environment	Internal structure holding identifiers and values
// Lexical Scoping	Scope is determined at code definition time, not call time
// Scope Chain	Chain of Lexical Environments to resolve variable access
// Closures	Functions remembering their outer Lexical Environment

//Scope has access to variables from all outer Scopes. It is variaable lookup in scope chain.
//Scope chain has nothing to do with the order in which functions are called.
// function calcAge(birthYear) {
//   const age = 2025 - birthYear;
//   function printAge() {
//     let output = `you are ${age}, born in ${birthYear}`;
//     console.log(output);
//     if (birthYear >= 2000 && birthYear <= 2010) {
//       var genz = true;
//       console.log(`congrats ${firstName} you are GenZ`);
//       function add(a, b) {
//         return a + b;
//       }
//       output = 'Hello!';
//     }
//     //console.log(genz); //var is not block scoped
//     //console.log(add(2, 2)); //function is block scoped in strict mode
//     //console.log(output);
//   }
//   printAge();
// }
// const firstName = 'Harsha';
// calcAge(2003);

//The global object is a special built-in object that provides variables and functions that are accessible anywhere in your code.
//The global object is the top-level object in JavaScript:
// In browsers, it is: window
// In Node.js, it is: global
// Variables and functions declared outside any function or block are automatically added as properties of the global object (in non-module scripts).
// It holds built-in functions like parseInt(), isNaN(), etc.
// It also holds constructors like Array, Object, Date, etc.
//Variables declared with var become properties of the global object.
// var x=5; console.log(window.x===x); //True

//Default value
// function greet(name = "Guest") {
//   console.log("Hello, " + name);
// }
// greet();           // Hello, Guest
// greet("Harsha");   // Hello, Harsha

// function test(val = "default") {
//   console.log(val);
// }
// test();            // "default"
// test(undefined);   // "default"
// test(null);        // null
// test("");          // ""

//Hoisting: Makes some types of variables accessible in the code before they are declared.
//Before execution, code is scanned for variable declarations, and for each variable, a new property is created
//in the variable environment
//using functions before actual declaration

//Temporal Dead Zone is the time between entering of a block scope and the point where a variable is declared
//with let or const. During this time variable exists but is not accessible.

//Strict Mode is a way to opt into a restricted variant of javascript. It makes your code cleaner,safer,and easier to debug by catching
//common mistakes and unsafe actions
//Features: prevents the use of undeclared variables
//converts silent erros into thrown errors
//Prevents this from referring to global object in functions.

//                       Hoisted         initialvalue            scope
//function declarations  yes             Aactual function        Block
//var varibales          yes             undefined               Function
//let & const variables  no              uninitialized           Block
//function expressions &         Depends on var or let/const
//rows

// console.log(me); //undefined
// console.log(job);
// console.log(year);

// var me = 'Jonas';
// let job = 'teacher';
// const year = 1991;

// Functions
// console.log(addDecl(2, 3));
// // console.log(addExpr(2, 3));
// console.log(addArrow);
// // console.log(addArrow(2, 3));

// function addDecl(a, b) {
//   return a + b;
// }

// const addExpr = function (a, b) {
//   return a + b;
// };

// var addArrow = (a, b) => a + b;

// // Example
// console.log(undefined);
// if (!numProducts) deleteShoppingCart();

// var numProducts = 10;

// function deleteShoppingCart() {
//   console.log('All products deleted!');
// }

// var x = 1;
// let y = 2;
// const z = 3;

// console.log(x === window.x); //true variables created with var will create property on global window object
// console.log(y === window.y); //false
// console.log(z === window.z); //false

//This Keyword
//It is a special variable that is created for every execution context. Takes the value of (points to) the owner of function in which
//this keyword is used
//This is not static and depends on how the function is called,and it's value is only assigned when the function is actually called
//Method this=object  that is calling the method

//Arrow functions this=this of surrounding function
//simple function: this=undefined in strict mode, otherwise window
//Event Listener: this=DOM element that handler is attached to

//console.log(this); //refers to global window object
// const calcAge = function (birthyear) {
//   console.log(2025 - birthyear); //22
//   console.log(this); //simple function this is undefined in strict mode otherwise it is window global object
// };
// calcAge(2003);
// const calcAgeArrow = birthYear => {
//   console.log(2025 - birthYear); // 22
//   console.log(this); // this refers to this of surrounding function i.e., line 178 it there is no surrounding function it refers to window object
// };
// calcAgeArrow(2003);

// const harsh = {
//   name: 'harsha',
//   year: 2003,
//   calcAge: function () {
//     console.log(this);
//     console.log(2025 - this.year); //2003
//   },
// };
// harsh.calcAge(); // 22
// const dora = {
//   year: 2005,
// };
// dora.calcAge = harsh.calcAge; //copying calcAge method
// dora.calcAge();

// const f = harsh.calcAge;
// f(); //undefined as it is simple function

// const harsh = {
//   firstName: 'harsha',
//   year: 2003,
//   calcAge: function () {
//     console.log(this);
//     console.log(2025 - this.year); //2003
// const genz = function () {
//   if (this.year >= 2000 && this.year <= 2015) { //this is undefined due to simple function call
//     console.log('you are GenZ kid');
//   }
// };
// genz(); //In simple function call this is undefined
//     const genz = () => {
//       if (this.year >= 2000 && this.year <= 2015) {
//         console.log(this); //Arrow function uses this keyword from parent scope here this is harsh
//         console.log('you are GenZ');
//       }
//     };
//     genz();
//     },
//   greet: () => {
//     console.log(`Hey ${this.firstName}`); // Arrow function doesn't have this so it points to global object window
//   },
// };
// harsh.greet();
// harsh.calcAge();

//Arguments keyword
//It only exits in regular functions and doesn't exist in arrow functions

// const addExpr = function (a, b) {
//   console.log(arguments);
//   return a + b;
// };
// addExpr(2, 3);
// addExpr(2, 5, 7, 8);

//Memory management
//Memory management in context of javascript is how js engine allocates space for variables in memory and later free up memoryspace taken by variables that are no
//longer needed so that application runs smoothly

//primitives and references to object are stored in call stack and objects are stored in heap memory
//objects are array,object literals,functions etc..

// const mary1 = {
//   firstName: 'mary',
//   lastName: 'williams',
//   age: 27,
// };
// const marriedMary = mary1; //mary and marriedMary points to same reference in heap we are passing reference here
// marriedMary.lastName = 'head';
// console.log('Before:', mary1); //{firstName: 'mary', lastName: 'head', age: 27}
// console.log('After:', marriedMary); //{firstName: 'mary', lastName: 'head', age: 27}

// const mary = {
//   firstName: 'mary',
//   lastName: 'williams',
//   age: 27,
//   family: ['Alice', 'Bob'],
// };
// //A shallow copy creates a new object/array, but copies references of nested objects/arrays instead of duplicating them.
// const maryCopy = { ...mary };
// maryCopy.lastName = 'David';
// maryCopy.family.push('alex');
// maryCopy.family.push('Smith'); //mary and maryCopy point to the same object
// console.log(mary); //{firstName: 'mary', lastName: 'williams', age: 27, family: Array(4)}
// console.log(maryCopy); //{firstName: 'mary', lastName: 'David', age: 27, family: Array(4)}

// //A deep copy creates a completely independent clone, including all nested objects and arrays.
// const maryClone = structuredClone(mary);
// maryClone.family.push('alex');
// maryClone.family.push('Smith');
// console.log(mary); //{firstName: 'mary', lastName: 'williams', age: 27, family: Array(4)}
// console.log(maryClone); //{firstName: 'mary', lastName: 'williams', age: 27, family: Array(6)}

//memory management
//call stack: variable environment is simply deleted when EC pops off stack
//HEAP: Garbage Collection

//Immediately invoked Function Expressions(IIFE):
// IIFE stands for Immediately Invoked Function Expression. It’s a function that:
// Is defined and
// Immediately executed (called) right after definition
// (function () {
//   // code here
// })();
// The outer parentheses () turn the function into an expression,
// the last () invokes it immediately and we can pass parameters.
//IIFE for function expression
// var greet=function(name){
//     //code
// }('Harsha');
//Arrow Function IIFE
// (() => {
//   console.log("Arrow IIFE!");
// })(); // 👉 Output: Arrow IIFE!
//Avoid polluting global scope	Variables inside IIFE are not accessible outside
//But var can be redeclared using var:
// var num;
// var num; // ✅ works fine

//call,apply and bind
// Absolutely! call(), apply(), and bind() are powerful JavaScript methods used to control the value of this inside functions.
// They’re all methods of Function.prototype and allow you to explicitly set the context (this) for function calls.

//Ex:
// const person = {
//   firstName: "Harsha",
//   lastName: "Velpumadugu"
// };
// function greet(greeting, punctuation) {
//   console.log(`${greeting}, ${this.firstName} ${this.lastName}${punctuation}`);
// }

//call
// greet.call(person, "Hello", "!");
// Output: Hello, Harsha Velpumadugu!
// this is explicitly set to person
// Arguments passed individually

//apply
//greet.apply(person, ["Hi", "!!"]);
// Output: Hi, Harsha Velpumadugu!!
//Works the same as call, but arguments are passed as an array

//blind
// const greetHarsha = greet.bind(person, "Welcome", ".");
// greetHarsha(); // Output: Welcome, Harsha Velpumadugu.
// Does not execute immediately
// Returns a new function with this bound to person

//Functional Programming
// Functional Programming (FP) is a programming paradigm where functions are treated as first-class citizens and the focus is on writing code that is:
// Pure (no side effects like modifying DOM)
// Composable (small functions combined to build complex ones)
// Immutable (doesn’t change original data)
// Declarative (describes what to do, not how to do it)
//map, reduce and filter are functional programming tools in js

//In strict mode this value is undefined in global scope
//In Non-strict mode this value is Global object in global scope

//Arrow functions are not suitable for methods inside an object
// const obj = {
//   name: "Harsha",
//   greet: () => {
//     console.log(this.name);
//   }
// };
// obj.greet(); // undefined

// const obj = {
//   name: "Harsha",
//   greet() {
//     console.log(this.name); // ✅ "Harsha"
//   }
// };
// obj.greet();

// const obj = {
//   name: "Harsha",
//   greet() {
//     const inner = () => {
//       console.log(this.name); // ✅ "Harsha"
//     };
//     inner();
//   }
// };
// obj.greet();
//Here, the arrow function inherits this from the regular function greet(), which has this bound to obj.

// const person = {
//   name: "Harsha",
//   greet() {
//     setTimeout(() => {
//       console.log("Hello, " + this.name); // ✅ Harsha
//     }, 1000);
//   }
// };
// person.greet();
//this in the arrow function inherits from greet()'s this, which is bound to person.

// | Context                     | `this` in Arrow Function                    |
// | --------------------------- | ------------------------------------------- |
// | Global scope                | `window` (non-strict), `undefined` (strict) |
// | Inside an object            | ❌ Not bound to the object                   |
// | Inside regular function     | ✅ Inherits from the parent                  |
// | Inside class method         | ✅ Inherits from method scope                |
// | In `setTimeout` or callback | ✅ Inherits from surrounding scope           |
