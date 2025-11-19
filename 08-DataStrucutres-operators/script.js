'use strict';

const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const openingHours = {
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  [weekdays[4]]: {
    open: 11,
    close: 23,
  },
  [weekdays[5]]: {
    open: 0,
    close: 24,
  },
};
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  openingHours,
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    time = '20:00',
    address,
  }) {
    console.log(`order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to 
    ${address} at ${time}`);
  },
  // orderPasta: function (ing1, ing2, ing3) {
  //   console.log(`Here is your pasta with ${ing1}, ${ing2},${ing3}`);
  // },
  orderPasta(ing1, ing2, ing3) {
    console.log(`Here is your pasta with ${ing1}, ${ing2},${ing3}`);
  },
  orderPizza: function (mainIngredient, ...otherIngredients) {
    console.log(mainIngredient, otherIngredients);
  },
};
//const user = [{ name: 'Harsha' }];
//console.log(user[0]?.name ?? 'User Array is Empty'); //Harsha

//Looping objects
//Property Names
// const properties = Object.keys(openingHours);
// for (const day of properties) {
//   console.log(day); //thu fri sat
// }

//Property Values
// const values = Object.values(openingHours);
// console.log(values);

// //Entire Object
// const entries = Object.entries(openingHours);
// for (const [key, { open, close }] of entries) {
//   console.log(`On ${key} we open at ${open} and close at ${close}`);
// }

//optional chaining if certain property doesn't exist it returns undefined immediately.
//With Optional Chaining
// console.log(restaurant.openingHours.mon?.open); //undefined
// console.log(restaurant.openingHours?.mon?.open); //undefined

// for (const day of weekdays) {
//   const open = restaurant.openingHours[day]?.open ?? 'closed';
//   console.log(open); //closed closed closed 12 11 0
// }
//functions
// console.log(restaurant.order?.(0, 1) ?? "Method doesn't exist"); //['Focaccia', 'Pasta']
// console.log(restaurant.orderSphagetti?.(0, 1) ?? "Method doesn't exist"); //Method doesn't exist

//Arrays
// const user = [{ name: 'Harsha' }];
// console.log(user[0]?.name ?? 'User Array is Empty'); //Harsha

//For-of Loop we can use break and continue
//const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
// for (const item of menu) {
//   console.log(menu);
// }
//for (const [i, el] of menu.entries()) {
//  console.log(`${i + 1}:${el}`);
//}
// const rest1 = {
//   name: 'Lotus',
//   numGuests: 0,
// };
// const rest2 = {
//   name: 'Mehfil',
//   owner: 'Harsha',
// };

// //nullish assignment operator it takes only null and undefined not '' or 0
// rest1.numGuests ??= 10;
// rest2.numGuests ??= 10;

// rest1.owner &&= '<Anonymous>';
// rest2.owner &&= '<Anonymous>';

// console.log(rest1); //{name: 'Lotus', numGuests: 0}
// console.log(rest2); //{name: 'Mehfil', owner: '<Anonymous>', numGuests: 10}

// restaurant.orderDelivery({
//   time: '22:30',
//   address: 'via del sole,21',
//   mainIndex: 2,
//   starterIndex: 2,
// });//order received! Garlic Bread and Risotto will be delivered to via del sole,21 at 22:30

// restaurant.orderDelivery({
//   address: 'via del sole,21',
// }); //order received! Bruschetta and Pizza will be delivered to
//via del sole,21 at 20:00

// const { name, categories, openingHours } = restaurant;
// console.log(name, categories, openingHours);

// const {
//   name: restaurantName,
//   categories: tags,
//   openingHours: hours,
// } = restaurant;
// console.log(restaurantName, tags, hours); //Classico Italiano (4) ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'] {thu: {…}, fri: {…}, sat: {…}}

//Default values
// const { menu = [], starterMenu: starters = [] } = restaurant;
// console.log(menu, starters); // [],  ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'].

//Mutating variables
// let a = 111;
// let b = 999;
// const obj = { a: 23, b: 7, c: 14 };
// ({ a, b } = obj);
// console.log(a, b); //23, 7

//nested objects
// const {
//   fri: { open, close },
// } = openingHours;
// console.log(open, close); //11, 23

//Destructuring Array
//original array is not affected

// const [first, second] = restaurant.categories;
// console.log(first, second); // Italian Pizzeria
// let [first, , second] = restaurant.categories;
// console.log(first, second); //Italian Vegetarian

// //switching variables
// [first, second] = [second, first];
// console.log(first, second); //Vegetarian Italian

// const [starter, mainCourse] = restaurant.order(1, 0);
// console.log(starter, mainCourse); //Bruschetta Pizza

//nested destructuring
// const nested = [2, 3, [5, 6]];
// const [i, , j] = nested;
// console.log(i, j); // 2 [5,6]
// const [x, , [y, z]] = nested;
// console.log(x, y, z); // 2, 5, 6

//Default values
// const [p = 1, q = 1, r = 1] = [8, 9];
// console.log(p, q, r); //8, 9, 1

//spread operator
// const arr = [1, 2, 3];
// const newArr = [5, 7, ...arr];
// console.log(newArr); //[5, 7, 1, 2, 3]
// console.log(...newArr); // 5 7 1 2 3

// const newMenu = [...restaurant.mainMenu, 'Gnocci'];
// console.log(newMenu); //['Pizza', 'Pasta', 'Risotto', 'Gnocci']

// //copy array
// const mainMenuCopy = [...restaurant.mainMenu];
// console.log(mainMenuCopy); //['Pizza', 'Pasta', 'Risotto']
// //join 2 arrays
// const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
// console.log(menu); //['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad', 'Pizza', 'Pasta', 'Risotto']

// //Iterables: arrays,strings,maps,sets, not objects
// const str = 'Harsha';
// const letters = [...str, ' ', 'S.'];
// console.log(letters); //['H', 'a', 'r', 's', 'h', 'a', ' ', 'S.']

// const ingredients = [
//   prompt("let's make pasta! Ingredient 1?"),
//   prompt('Ingredient2'),
//   prompt('Ingredient3'),
// ];
// console.log(ingredients); //['a', 'b', 'c']
// restaurant.orderPasta(...ingredients); //Here is your pasta with a, b, c

// //objects
// const newRestaurant = { ...restaurant, founder: 'Harsha', foundedIn: 2013 };
// console.log(newRestaurant);

//Rest pattern and Rest parameters
//Spread operator is  to unpack an array
//Rest is used to pack elements into an array

//Spread, because on RIGHT side of =
// const arr = [1, 2, ...[3, 4, 5]];

// //REST,because on left side of =
// const [a, b, ...others] = [1, 2, 3, 4, 5];
// console.log(a, b, others); //1 2 (3) [3, 4, 5]

// const [pizza, , risotto, ...otherFood] = [
//   ...restaurant.mainMenu,
//   ...restaurant.starterMenu,
// ];
// console.log(pizza, risotto, otherFood); //Pizza Risotto (4) ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad']

// //objects
// const { sat, ...weekdays } = restaurant.openingHours;
// console.log(sat, weekdays); //{open: 0, close: 24}close: 24open: 0[[Prototype]]: Object {thu: {…}, fri: {…}}

// //Functions
// const add = function (...numbers) {
//   let sum = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
//   }
//   console.log(sum);
// };
// add(2, 3); //5
// add(5, 3, 7, 2); //17
// add(8, 5, 1, 2, 3, 4, 6); //29
// const x = [23, 5, 7];
// add(...x); //35
// restaurant.orderPizza('mushrooms', 'onion', 'Spinach'); //mushrooms (2) ['onion', 'Spinach']

//use-any datatype ,return ANY Datatype,short-circuiting
// console.log(3 || 'Harsha'); //If first operand is truthy value then it returns first value and don't take a look at second operand ans:3
// console.log('' || 'Harsha'); // Harsha as '' is falsy value
// console.log(true || 0); //true
// console.log(undefined || null); //null

// restaurant.numGuests = 0;
// //nullish:null and undefined NOT(0 or '')
// const guests = restaurant.numGuests ?? 10;
// console.log(guests);

// console.log(0 && 'Harsha'); //0
// console.log(7 && 'Harsha'); //Harsha
// console.log('Hello' && 23 && null && 'Harsha'); //null

// restaurant.orderPizza && restaurant.orderPizza('mushroom', 'spinach'); //mushroom ['spinach']

//TASK
const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};
//Challenge 1
// 1. Create one player array for each team (variables 'players1' and 'players2')
// 2. The first player in any player array is the goalkeeper and the others are field players. For Bayern Munich (team 1) create one variable ('gk') with the goalkeeper's name, and one array ('fieldPlayers') with all the remaining 10 field players
// 3. Create an array 'allPlayers' containing all players of both teams (22 players)
// 4. During the game, Bayern Munich (team 1) used 3 substitute players. So create a new array ('players1Final') containing all the original team1 players plus 'Thiago', 'Coutinho' and 'Perisic'
// 5. Based on the game.odds object, create one variable for each odd (called 'team1', 'draw' and 'team2')
// 6. Write a function ('printGoals') that receives an arbitrary number of player names (NOT an array) and prints each of them to the console, along with the number of goals that were scored in total (number of player names passed in)
// 7. The team with the lower odd is more likely to win. Print to the console which team is more likely to win, WITHOUT using an if/else statement or the ternary operator.

// TEST DATA FOR 6: Use players 'Davies', 'Muller', 'Lewandowski' and 'Kimmich'. Then, call the function again with players from game.scored

// //1.
// const [players1, players2] = game.players;
// console.log(players1, players2);
// //2.
// const [gk, ...fieldPlayers] = players1;
// console.log(gk, fieldPlayers);
// //3.
// const allPlayers = [...players1, ...players2];
// console.log(allPlayers);
// //4.
// const players1Final = [...players1, 'Thiago', 'Numen'];
// console.log(players1Final);
// //5.
// //const { team1, x: draw, team2 } = game.odds;
// const {
//   odds: { team1, x: draw, team2 },
// } = game;
// console.log(team1, draw, team2);

// //6.
// const printGoals = function (...players) {
//   console.log(`${players.length} goals were scored`);
// };
// printGoals('a', 'b', 'c', 'd');
// printGoals('a', 'b');
// printGoals(...game.scored);

// //7.
// team1 < team2 && console.log('Team1 is more likely to win!!');
// team1 > team2 && console.log('Team2 is more likely to win!!');

//Challenge 2
// 1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
// 2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
// 3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
//       Odd of victory Bayern Munich: 1.33
//       Odd of draw: 3.25
//       Odd of victory Borrussia Dortmund: 6.5
// Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

// BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
//       {
//         Gnarby: 1,
//         Hummels: 1,
//         Lewandowski: 2
//       }

//1.
// for (const [i, player] of game.scored.entries()) {
//   //array
//   console.log(`Goal ${i + 1}:${player}`);
// }
// //2.
// let avg = 0;
// for (const odd of Object.values(game.odds)) {
//   avg += odd;
// }
// avg /= Object.values(game.odds).length;
// console.log(avg);

// //3.
// for (const [team, odd] of Object.entries(game.odds)) {
//   console.log(team, odd);
//   const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
//   console.log(`Odd of ${teamStr} ${odd}`);
// }
// //4.
// const scorers = {};
// for (const player of game.scored) {
//   scorers[player] ? scorers[player]++ : (scorers[player] = 1);
// }
// console.log(scorers); //{Lewandowski: 2, Gnarby: 1, Hummels: 1}

// //Sets It is a collection of unique values
// const ordersSet = new Set(['pasta', 'pizza', 'pasta']);
// console.log(ordersSet.size); //3
// console.log(ordersSet.has('pizza')); //true
// console.log(ordersSet.has('Spinach')); //false
// ordersSet.add('spinach');
// ordersSet.delete('spinach');
// //ordersSet.clear(); // To delete all elements in a set
// for (const order of ordersSet) {
//   console.log(order); //pasta pizza
// }

// const staff = ['Waiter', 'Chef', 'Chef', 'Waiter'];
// const staffUnique = [...new Set(staff)];
// console.log(staffUnique); //['Waiter', 'Chef']
// console.log(new Set('Harsha').size); //5

// const italianFoods = new Set([
//   'pasta',
//   'gnocchi',
//   'tomatoes',
//   'olive oil',
//   'garlic',
//   'basil',
// ]);

// const mexicanFoods = new Set([
//   'tortillas',
//   'beans',
//   'rice',
//   'tomatoes',
//   'avocado',
//   'garlic',
// ]);

// const commonFoods = italianFoods.intersection(mexicanFoods);
// console.log(...commonFoods); //tomatoes garlic

// const italianMexicanFusion = italianFoods.union(mexicanFoods);
// console.log(...italianMexicanFusion); // pasta gnocchi tomatoes olive oil garlic basil tortillas beans rice avocado

// const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
// console.log(...uniqueItalianFoods); //pasta gnocchi olive oil basil

// const uniqueItalianAndMexicanFoods =
//   italianFoods.symmetricDifference(mexicanFoods);
// console.log(...uniqueItalianAndMexicanFoods);

//Map is a datastructure where the data is stored in key value pairs
//In objects keys are always strings
//In Maps key's can be of any type

// const rest = new Map();
// rest.set('name', 'Harsha');
// rest.set(1, 'Hyderabad');
// rest
//   .set('categories', ['Italian', 'Organic', 'Vegetarian'])
//   .set('open', 11)
//   .set(true, 'We are open')
//   .set(false, 'we are closed');

// console.log(rest.get('categories')); //['Italian', 'Organic', 'Vegetarian']
// console.log(rest.has('categories')); // true
// rest.delete(2); // 2 key is removed from map
// //rest.clear() //remove all elements from maps
// const arr = [1, 2];
// rest.set(arr, 'Test');
// console.log(rest.get(arr)); //Test

// const question = new Map([
//   ['question', 'What is best programming language'],
//   [1, 'C'],
//   [2, 'Java'],
//   [3, 'JavaScript'],
//   [true, 'Correct'],
//   [false, 'Wrong'],
// ]);

// //Convert object to map
// const hoursMap = new Map(Object.entries(openingHours));
// console.log(hoursMap); //{'thu' => {…}, 'fri' => {…}, 'sat' => {…}}
// //convert map to array
// console.log([...hoursMap]); //[Array(2), Array(2), Array(2)]

// //Iteration
// for (const [key, value] of question) {
//   if (typeof key === 'number') {
//     console.log(key, value);
//   }
// }

// console.log([...question.keys()]);//['question', 1, 2, 3, true, false]
// console.log([...question.values()]);//['What is best programming language', 'C', 'Java', 'JavaScript', 'Correct', 'Wrong']

//Strings
const airline = 'TAP Air Portugal';
console.log(airline[0], airline[1], airline[4]); // i n
console.log(airline.length); //16
console.log(airline.indexOf('r')); //6
console.log(airline.lastIndexOf('r')); //10
console.log(airline.indexOf('Portugal')); //8
console.log(airline.slice(4)); //Air Portugal
console.log(airline.slice(4, 7)); //Air
console.log(airline.slice(0, airline.indexOf(' '))); //TAP
console.log(airline.slice(airline.lastIndexOf(' ') + 1)); //Portugal
console.log(airline.toLowerCase()); //tap air portugal
console.log(airline.toUpperCase()); //TAP AIR PORTUGAL

const email = 'helloharsha@gmail.com';
const loginemail = '  HelloHarsha@Gmail.com \n';
const normalizeEmail = loginemail.toLowerCase().trim();
console.log(email === normalizeEmail); //true

//replacing
const priceGB = '288,98%';
const priceUS = priceGB.replace('%', '$').replace(',', '.');
console.log(priceUS); //288.98$

//replaceAll methods replaces all string that want to be replaced
//Booleans
const plane = 'Airbus A320neo';
console.log(plane.includes('A320')); //true
console.log(plane.startsWith('Airbus')); //true
console.log(plane.endsWith('neo')); //true

//split and join
console.log('a+very+nice+string'.split('+')); //['a', 'very', 'nice', 'string']
console.log('Harsha Vardhan'.split(' ')); //['Harsha', 'Vardhan']
const [firstName, lastName] = 'Harsha Vardhan'.split(' ');
const newName = ['Mr.', firstName, lastName].join('');
console.log(newName); //Mr.HarshaVardhan

//padding
const message = 'Go to gate 23!';
console.log(message.padStart(25, '+')); //+++++++++++Go to gate 23!
console.log(message.padEnd(25, '+')); //Go to gate 23!+++++++++++

const maskCreditCard = function (number) {
  const str = number + '';
  const last = str.slice(-4);
  return last.padStart(str.length, '*');
};
console.log(maskCreditCard(646382929290)); //********9290

//Repeat
const msg = 'Harsha';
console.log(msg.repeat(5)); //HarshaHarshaHarshaHarshaHarsha
console.log(msg.substring(0, 5)); //Harsh

//In built function
//Flatten Array
// const input = [1, [2, [3, 4], 5], 6];
// const output = input.flat(Infinity); //flat(Infinity) flattens any depth of nesting
// console.log(output); // [1, 2, 3, 4, 5, 6]

//Recursive
// function flattenArray(arr) {
//   const result = [];
//   for (let item of arr) {
//     if (Array.isArray(item)) {
//       result.push(...flattenArray(item));  // <-- recursion happens here
//     } else {
//       result.push(item);
//     }
//   }
//   return result;
// }

//Iterative
// function flattenArrayIterative(arr) {
//   const stack = [...arr]; // copy input
//   const result = [];
//   while (stack.length > 0) {
//     const current = stack.pop();
//     if (Array.isArray(current)) {
//       stack.push(...current); // push nested elements back to stack
//     } else {
//       result.push(current); // add value to result
//     }
//   }
//   return result.reverse(); // reverse to restore original order
// }

// 2. Group an array of objects by the 'city' property.
// Input:
// [
//  { name: 'Alice', city: 'New York' },
//  { name: 'Bob', city: 'London' },
//  { name: 'Charlie', city: 'New York' }
// ]
// Output: {
//  'New York': [{ name: 'Alice', city: 'New York' }, { name: 'Charlie', city: 'New York' }],
//  'London': [{ name: 'Bob', city: 'London' }]
// }

// const input = [
//   { name: 'Alice', city: 'New York' },
//   { name: 'Bob', city: 'London' },
//   { name: 'Charlie', city: 'New York' },
// ];
// const output = Object.groupBy(input, person => person.city);
// console.log(output);

//reduce() needs acc to carry the updated result to the next iteration.

// function groupByCity(arr) {
//   return arr.reduce((acc, person) => {
//     const city = person.city;

//     if (!acc[city]) {
//       acc[city] = []; // Create new array for city if not already there
//     }

//     acc[city].push(person); // Add person to that city group
//     return acc;
//   }, {});
// }
// const input = [
//   { name: 'Alice', city: 'New York' },
//   { name: 'Bob', city: 'London' },
//   { name: 'Charlie', city: 'New York' },
// ];
// const output = groupByCity(input);
// console.log(output);

// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
// const count = {};
// for (const fruit of fruits) {
//   count[fruit] === undefined ? (count[fruit] = 1) : count[fruit]++;
// }
// console.log(count);

//Object is not iterable
// Object.keys(obj);    // ['a', 'b']
// Object.values(obj);  // [1, 2]
// Object.entries(obj); // [['a', 1], ['b', 2]]
// for (const [key, value] of Object.entries(obj)) {
//   console.log(key, value);
// }
