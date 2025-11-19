// const currencies = new Map([
//   ['USD', 'united states Dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound Sterling'],
// ]);
// let arr = ['a', 'b', 'c', 'd', 'e'];
// //slice
// console.log(arr.slice(2)); //['c', 'd', 'e']
// console.log(arr.slice(2, 4)); //['c', 'd']
// console.log(arr.slice(-2)); //['d', 'e']
// console.log(arr.slice(1, -2)); //['b','c']
// console.log(arr.slice()); // ['a', 'b', 'c', 'd', 'e']
// console.log([...arr]); // ['a', 'b', 'c', 'd', 'e']

//splice It mutates the array
// console.log(arr.splice(2)); //['c','d', 'e']
// console.log(arr); //['a','b']
// arr.splice(1, 2);//starting index, no of elements to be deleted
// console.log(arr); //['a','d','e']

//Reverse It mutates the array
// const har = ['h', 'a', 'r', 's', 'h', 'a'];
// console.log(har.reverse()); //['a', 'h', 's', 'r', 'a', 'h']
// console.log(har); //['a', 'h', 's', 'r', 'a', 'h']

// //Concat
// const letters = arr.concat(har);
// console.log(letters); //['a', 'b', 'c', 'd', 'e', 'a', 'h', 's', 'r', 'a', 'h']

// //Join
// console.log(letters.join('-')); //a-b-c-d-e-a-h-s-r-a-h

//New At Method
// const arr = [23, 11, 64];
// console.log(arr[0]); //23
// console.log(arr.at(0)); //23
// console.log('Harsha'.at(0)); //H

// //getting lastelement
// console.log(arr[arr.length - 1]); //64
// console.log(arr.slice(-1)[0]); //64
// console.log(arr.at(-1)); //64

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
//For of Loop
// for (const [i, movement] of movements.entries()) {
//   if (movement > 0) {
//     console.log(`${i + 1}. you deposited ${movement}`);
//   } else {
//     console.log(`${i + 1}. You withdraw ${Math.abs(movement)}`);
//   }
// }
// //For each Method in this we can't use break and continue statements
// movements.forEach((movement, idx, arr) => {
//   if (movement > 0) {
//     console.log(`${idx + 1}. you have deposited ${movement}`);
//   } else {
//     console.log(`${idx + 1}. you witdrew ${Math.abs(movement)}`);
//   }
// });
//Data Transformations: Map, Reduce and Filter
//Map returns a new Array containing results of applying an operation on all original array elements
//Filter:Filter returns a new Array containing array elements that passed a specified test condition
//Reduce:Reduce boils all array elements down to single value

//Map:
// const eurToUsd = 1.1;
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const movementsUSD = movements.map((mov, i, arr) => {
//   return (mov = mov * eurToUsd);
// });
// console.log(movementsUSD); //[220.00000000000003, 495.00000000000006, -440.00000000000006, 3300.0000000000005, -715.0000000000001, -143, 77, 1430.0000000000002]

//Filter
//const deposits = movements.filter(mov => mov > 0);
//console.log(deposits); //[200, 450, 3000, 70, 1300]
//const withdrawals = movements.filter(mov => mov < 0);
//console.log(withdrawals); //[-400, -650, -130]

//Reduce
// const balance = movements.reduce((acc, curr, i, arr) => {
//   return acc + curr;
// }, 0); //Here is 0 is inital value of accumulator
// console.log(balance);

//max element
// const max = movements.reduce((acc, curr) => {
//   if (acc > curr) {
//     return acc;
//   } else {
//     return curr;
//   }
// });
// console.log(max); //3000
//const eurToUsd = 1.1;

//pipeline
// const totalDepositUSD = movements
//   .filter(mov => mov > 0)
//   .map((mov, i, arr) => {
//     //console.log(arr); //debugging line
//     return mov * eurToUsd;
//   })
//   .reduce((acc, mov) => acc + mov, 0);
// console.log(totalDepositUSD); //5522.000000000001

//find It returns only one element i.e., first matched element based on condition
// const firstWithdrawal = movements.find(mov => mov < 0);
// console.log(firstWithdrawal); //-400

//sorting Arrays
// const owners = ['Harsh', 'Aiden', 'Dheeraj'];
// console.log(owners.sort()); //['Aiden', 'Dheeraj', 'Harsh']
// console.log(movements.sort()); //[-130, -400, -650, 1300, 200, 3000, 450, 70]

//return <0 A, B (keep order)
//return >0, B, A (switch order)
//ascending order
// movements.sort((a, b) => {
//   if (a > b) {
//     return 1;
//   }
//   if (a < b) {
//     return -1;
//   }
// });
// console.log(movements); //[-650, -400, -130, 70, 200, 450, 1300, 3000]

//Array Grouping
// const groupedMovements = Object.groupBy(movements, movement =>
//   movement > 0 ? 'deposits' : 'withdrawals'
// );
// console.log(groupedMovements); //deposits [200, 450, 3000, 70, 1300] withdrawals [-400, -650, -130]

//Numbers
//console.log(23 === 23.0); //true;
//Base 10 - 0 to 9
//Base 2= 0 and 1
// console.log(0.1 + 0.2 === 0.3); //false In Js numbers are stored in 64 bit binary floating point format some decimals can't be exactly represented in binary
// console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); //true Number.EPSILON is smallest difference JS can reliably distinguish between two numbers
// console.log(Number('23')); //convert string to number
// console.log(Number.parseInt('30px', 10)); //30
// console.log(Number.parseInt('e30', 10)); //NaN

// console.log(Number.parseInt('2.5rem')); //2
// console.log(Number.parseFloat('2.5rem')); //2.5

// console.log(Number.isNaN(20)); //false
// console.log(Number.isNaN('20')); //false
// console.log(Number.isNaN(+'20x')); //true

// //checking if value is a number
// console.log(Number.isFinite(20)); //true
// console.log(Number.isFinite('20')); //false
// console.log(Number.isFinite(23 / 0)); //false
// console.log(Number.isInteger(23)); //true
// console.log(Number.isInteger(23.0)); //true;

// console.log(Math.sqrt(25)); //5
// console.log(25 ** (1 / 2)); //5
// console.log(10 ** 2); //100
// console.log(Math.max(10, 11, 22)); //22
// console.log(Math.max(11, 12, '13')); //13
// console.log(Math.min(-22, 14, 18)); //-22
// console.log(Math.PI * Number.parseFloat('10px') ** 2); //314.1592653589793
// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1)) + min;
// console.log(randomInt(0, 3)); //Math.random()*2 returns value between 0 and 1.99999
// console.log(Math.round(22.3)); //22
// console.log(Math.round(22.7)); //23
// console.log(Math.floor(22.3)); //22
// console.log(Math.ceil(22.3)); //23
// console.log(Math.trunc(22.8)); //22
// console.log(Math.floor(-23.4)); //-24

// console.log((2.7).toFixed(0)); //3 string
// console.log((2.735).toFixed(2)); //2.73 string
// console.log(5 % 2); //1
// console.log(5 / 2); //2.5

//const now = new Date(Date.now());
// console.log(now); //Sun Jun 22 2025 09:31:59 GMT+0530 (India Standard Time)
// console.log(new Date(0)); //Thu Jan 01 1970 05:30:00 GMT+0530 (India Standard Time)
// console.log(new Date(3 * 24 * 60 * 60 * 1000)); //sun Jan 04 1970 05:30:00 GMT+0530 (India Standard Time)
// const future = new Date(2025, 9, 22, 10, 0);
// console.log(future.getFullYear()); //2025
// console.log(future.getMonth()); //9
// console.log(future.getDate());//22
// console.log(future.getDay());//3
// console.log(future.getHours());//10
// console.log(future.getMinutes());//0
// console.log(future.toISOString());//2025-10-22T04:30:00.000Z

//setTimeout and setTimeInterval
//setTimeout Executes a function once after a specified delay (in milliseconds).
//setInterval Executes a function repeatedly at specified intervals (in milliseconds).
//clearTimeout(timerId) — Stops a setTimeout
//clearInterval(timerId) — Stops a setInterval
// setTimeout(
//   name => {
//     console.log(`Hi ${name}`);
//   },
//   1000,
//   'Velpumadugu'
// ); //Here 'Velpumadugu'is argument passed to callback.1000 is delay time
// function showCount(count) {
//   console.log(`count is ${count}`);
// }
// let count = 0;
// const id = setInterval(showCount, 1000, ++count);
// setTimeout(() => clearInterval(id), 5000); prints count is 1 for 4 times at 5th second it stops Interval
// let count = 0;
// const id = setInterval(
//   name => {
//     count++;
//     console.log(`${count} : ${name}`);
//     if (count === 5) {
//       clearInterval(id);
//     }
//   },
//   1000,
//   'Harsha'
// ); //1 : Harsha after 1 second 2 : Harsha after 1 second 3 : Harsha after 1 second 4 : Harsha after 1 second 5 : Harsha

//Bankist
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',
  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-07-26T17:01:17.194Z',
    '2020-07-28T23:36:17.929Z',
    '2020-08-01T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-07-26T17:01:17.194Z',
    '2020-07-28T23:36:17.929Z',
    '2020-08-01T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2, account3, account4];
const groupedAccounts = Object.groupBy(accounts, account => account.type);
console.log(groupedAccounts); //{premium: Array(2), standard: Array(1), basic: Array(1)}

//elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const displayMovements = function (acc, sort) {
  containerMovements.innerHTML = '';
  const combinedMovsDates = acc.movements.map((mov, i) => ({
    movement: mov,
    movementDate: acc.movementsDates[i],
  }));
  if (sort) {
    combinedMovsDates.sort((a, b) => a.movement - b.movement);
  }
  combinedMovsDates.forEach(function (obj, i) {
    const type = obj.movement > 0 ? 'deposit' : 'withdrawal';
    const date = new Date(obj.movementDate);
    const day = `${date.getDate()}`.padStart(2, 0);
    const month = `${date.getMonth() + 1}`.padStart(2, 0);
    const year = date.getFullYear();

    const displayDate = `${day}/${month}/${year}`;
    const html = `<div class="movements__row">
          <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
          <div class="movements__date">${displayDate}</div>
          <div class="movements__value">${obj.movement.toFixed(2)}€</div>
        </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (acc) {
  const balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  acc.balance = balance;
  labelBalance.textContent = `${balance.toFixed(2)}€`;
};

const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${incomes.toFixed(2)}€`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(out).toFixed(2)}€`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((mov, i, arr) => {
      //console.log(arr);
      return mov >= 1;
    })
    .reduce((acc, mov) => acc + mov, 0);
  labelSumInterest.textContent = `${interest.toFixed(2)}€`;
};

const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);
//console.log(accounts);
const updateUI = function (acc) {
  displayMovements(acc);
  calcDisplayBalance(acc);
  calcDisplaySummary(acc);
};

let currentAccount;

const now = new Date();
const day = `${now.getDate()}`.padStart(2, 0);
const month = `${now.getMonth() + 1}`.padStart(2, 0);
const year = now.getFullYear();
const hour = `${now.getHours()}`.padStart(2, 0);
const min = `${now.getMinutes()}`.padStart(2, 0);

labelDate.textContent = `${day}/${month}/${year}, ${hour}:${min}`;

btnLogin.addEventListener('click', function (e) {
  e.preventDefault();
  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value
  );
  //console.log(currentAccount);
  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    labelWelcome.textContent = `Welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 1;
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();
    updateUI(currentAccount);
  }
});
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferTo.value = '';
  if (
    amount > 0 &&
    currentAccount.balance >= amount &&
    currentAccount.username !== receiverAcc.username
  ) {
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    currentAccount.movementsDates.push(new Date().toISOString());
    receiverAcc.movementsDates.push(new Date().toISOString());
    updateUI(currentAccount);
  }
  //console.log(amount, receiverAcc);
});
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Math.floor(inputLoanAmount.value);
  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    setTimeout(() => {
      currentAccount.movements.push(amount);
      currentAccount.movementsDates.push(new Date().toISOString());
      updateUI(currentAccount);
    }, 2000);
    inputLoanAmount.value = '';
  }
});
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  if (
    inputCloseUsername.value === currentAccount.username &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );
    console.log(index);
    accounts.splice(index, 1);
    containerApp.style.opacity = 0;
    inputCloseUsername.value = inputClosePin.value = '';
  }
});
let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});
