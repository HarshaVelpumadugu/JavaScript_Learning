//modules are reusable piece of code that encapsulates implementation details
//modules are small building blocks that we put together to build complex applications
//modules can be developed in isolation with out thinking about entire codebase.
//modules allows us to easily reuse the same code,even across multiple projects

//ES6 modules:
//Modules stored in files, exactly one module per file
//modules are imported synchronously
//import is basically a reference to export or live connections to export
// import { addToCart, shippingCost as Price } from './shoppingCart.js';

// console.log(Price);
// addToCart('bread', 5);

//named imports
// import * as ShoppingCart from './shoppingCart.js';
// ShoppingCart.addToCart('Bread', 5);
// console.log(ShoppingCart.shippingCost);

//default imports
// import add from './shoppingCart.js';
// add('Pizza', 10);

//combination of both
// import add, { cart } from './shoppingCart.js'; //add is default import and cart is named import
// add('Pizza', 10);
// add('burger', 10);
// console.log(cart);

//Common JS modules
//Import
// const { addToCart } = require('./shoppingCart');

//Export
// exports.addToCart = function (product, quantity) {
//   cart.push({ product, quantity });
//   console.log(`${quantity} ${product} added to Cart`);
// };
// or
//module.exports={addToCart}
