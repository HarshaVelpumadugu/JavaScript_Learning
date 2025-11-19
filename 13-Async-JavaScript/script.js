"use strict";
//synchronous code is executed line by line
//Each line of code waits for previous line to finish
//Long running operations block code execution
//Asyncrhounous code is executed after a task that runs in background finishes.
//Asynchronous code is non-blocking
//Execution doesn't wait for an asynchronous task to finish its work
//call backs functions alone don't make code asynchronous ex:[1,2,3].map(v=>v*2);
//AJAX Asynchronous Javascript and XML allows us to communicate with remote web servers in an asynchronous way.
//with AJAX calls, we can request data from web servers dynamically
//API is a piece of software that can be used by another piece of software in order to allow applications to talk to each other.
//XML is a dataformat
const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

const renderCountry = function (data, className = "") {
  const html = `<article class="country ${className}">
          <img class="country__img" src="${data.flag}" />
          <div class="country__data">
            <h3 class="country__name">${data.name}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${(
              +data.population / 1000000
            ).toFixed(1)} people</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${
              data.currencies[0].name
            }</p>
          </div>
        </article>`;
  countriesContainer.insertAdjacentHTML("beforeend", html);
  countriesContainer.style.opacity = 1;
};

// const getCountryAndNeighbour = function (country) {
//   //AJAX call country 1
//   const request = new XMLHttpRequest();
//   request.open(
//     "GET",
//     `https://countries-api-836d.onrender.com/countries/name/${country}`
//     //`https://restcountries.com/v3.1/name/${country}`
//   );
//   request.send();
//   request.addEventListener("load", function () {
//     const [data] = JSON.parse(this.responseText);
//     console.log(data);
//     //render country
//     renderCountry(data);
//     //Get Neighbour country 2
//     //const [neighbour] = data.borders;
//     const [neighbour] = data.borders;
//     if (!neighbour) {
//       return;
//     }
//     const request2 = new XMLHttpRequest();
//     request2.open(
//       "GET",
//       `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`
//       //`https://restcountries.com/v3.1/alpha/${neighbour}`
//     );
//     request2.send();
//     request2.addEventListener("load", function () {
//       const data2 = JSON.parse(this.responseText);
//       console.log(data2);
//       renderCountry(data2, "neighbour");
//     });
//   });
// };
// getCountryAndNeighbour("Pakistan");

// //callback hell:Callback Hell is a situation in JavaScript where multiple nested callbacks are used for asynchronous operations,
// //  leading to code that is difficult to read, maintain, and debug.

// setTimeout(() => {
//   console.log("1 second passed");
//   setTimeout(() => {
//     console.log("2 seconds passed");
//     setTimeout(() => {
//       console.log("3 seconds passed");
//     }, 1000);
//   }, 1000);
// }, 1000);

//Promises and FetchAPI
// Promise is an object that is used as a placeholder for the future result of an asynchronous operation.
//Instead of nesting callbacks, we can chain promises for a sequence of asynchronous operations:escaping callback hell
//It has 3 states:
//pending:It is a Initial state. During this time Asynchronous task is doing it's work in background
//fulfilled:The task completed successfully and promise is resolved with a value.
//rejected: There has been an error during asynchronous task
//Promises get rid of callback-hell.

//The event loop continuously checks the call stack and the callback queues, pushing tasks from the callback queue
// to the stack  when it’s empty,allowing asynchronous code to run non-blockingly.
//1.JS code runs on the call stack 2.Async tasks are sent to web API's once done results go to queues. 3.The event loop
//pushes them back to stack when it's empty.
//asynchronous tasks run on Web API's such as fetch(),setTimeout(),DOM().
//callbacks related to promises are stored in microtasks queue. Event loop gives more priority to microtasks queue than callback queues.
//Microtasks queue executed first and only after that callbacks in callback queue are executed.

const renderError = function (msg) {
  countriesContainer.insertAdjacentHTML("beforeend", msg);
  countriesContainer.style.opacity = 1;
};

const getJSON = function (url, errorMsg = "Something went wrong") {
  return fetch(url).then((response) => {
    if (!response.ok) throw new Error(`${errorMsg} (${response.status})`);

    return response.json();
  });
};

// const getCountryData = function (country) {
//   fetch(`https://countries-api-836d.onrender.com/countries/name/${country}`)
//     .then((response) => {
//       console.log(response); //Response {type: 'cors', url: 'https://countries-api-836d.onrender.com/countries/name/pakistan', redirected: false, status: 200, ok: true, …}
//       if (!response.ok) {
//         throw new Error(`Country not found ${response.status}`); //throwing manual error
//       }
//       return response.json(); //json() is also an asynchronous operation it will also return a promise
//     })
//     .then((data) => {
//       console.log(data);
//       renderCountry(data[0]);
//       const neighbour = data[0].borders[0];
//       if (!neighbour) return;
//       //country2
//       return fetch(
//         `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`
//       );
//     })
//     .then((response) => response.json())
//     .then((data) => renderCountry(data, "neighbour"))
//     .catch((err) => renderError(`Something went wrong ${err.message}`))
//     .finally(() => {
//       countriesContainer.style.opacity = 1;
//     }); //catch can be added at last
// };
// btn.addEventListener("click", function () {
//   getCountryData("pakistan");
//   btn.style.opacity = 0;
// });

// console.log("Test Start");
// setTimeout(() => {
//   console.log("0 Seconds Timer!");
// }, 0); //This will be sent to callback queue
// Promise.resolve("Resolved Promise1").then((res) => {
//   for (let i = 0; i < 100000000; i++) {}
//   console.log(res);
// }); //This callback will be sent to microtasks queue
// console.log("Test end");
// // Order of printing: 1.Test Start 2.Test End 3.Resolved Promise1 4.0 Seconds Timer!

//Creating Promise
// const lotteryPromise = new Promise((resolve, reject) => {
//   console.log("lottery draw is happening");
//   setTimeout(() => {
//     if (Math.random() >= 0.5) {
//       resolve("You Win!!");
//     } else {
//       reject("You lost you money!!");
//     }
//   }, 2000);
// });

//consume promises
// lotteryPromise
//   .then((response) => {
//     console.log(response);
//   })
//   .catch((err) => {
//     console.error(err);
//   });

//Promisifying setTimeout
// const wait = function (seconds) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve();
//     }, seconds * 1000);
//   });
// };
// wait(1)
//   .then(() => {
//     console.log("I have waited for 1 seconds");
//     return wait(1);
//   })
//   .then(() => {
//     console.log("I have waited for 2 seconds");
//     return wait(1);
//   })
//   .then(() => {
//     console.log("I have waited for 3 seconds");
//     return wait(1);
//   })
//   .then(() => {
//     console.log("I have wiated for 4 seconds");
//   });

// Promise.resolve("abc").then((x) => console.log(x)); //This resolves immediately
// Promise.catch(new Error("Problem")).catch((x) => console.error(x));

//JavaScript is single threaded only one task runs on main thread
//Async function always returns a promise
//Await keyword pauses the execution of async function (not whole program) until promise is resolved/rejected.
//It Avoids call back hell and complex promise chains.
//Async functions (Time consuming tasks) like fetch() setTimeout() are handled by web APIs and are running in background with
// out blocking main thread.
//Async/Await makes our code look like synchronous

const whereAmI = async function (country) {
  try {
    const res = await fetch(
      `https://countries-api-836d.onrender.com/countries/name/${country}`
    );
    if (!res.ok) {
      throw new Error("Problem in getting data");
    }
    console.log(res);
    const data = await res.json();
    console.log(data);
    renderCountry(data[0]);
    const neighbour = data[0].borders[2];
    if (!neighbour) {
      return;
    }
    const res2 = await fetch(
      `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`
    );
    if (!res2.ok) {
      throw new Error("problem in getting country neighbour!!");
    }
    console.log(res2);
    const data2 = await res2.json();
    console.log(data2);
    renderCountry(data2, "neighbour");
  } catch (err) {
    console.error(err.message);
    renderError(`Something went wrong!! ${err.message}`);
  }
};
btn.addEventListener("click", function () {
  whereAmI("Pakistan");
  btn.style.opacity = 0;
});

//Running Promises in parallel
const get3Countries = async function (c1, c2, c3) {
  try {
    // const [data1] = await getJSON(
    //   `https://countries-api-836d.onrender.com/countries/name/${c1}`
    // );
    // const [data2] = await getJSON(
    //   `https://countries-api-836d.onrender.com/countries/name/${c2}`
    // );
    // const [data3] = await getJSON(
    //   `https://countries-api-836d.onrender.com/countries/name/${c3}`
    // );
    const data = await Promise.all([
      getJSON(`https://countries-api-836d.onrender.com/countries/name/${c1}`),
      getJSON(`https://countries-api-836d.onrender.com/countries/name/${c2}`),
      getJSON(`https://countries-api-836d.onrender.com/countries/name/${c3}`),
    ]); //It will run all three promises in parallel as they are not dependent on one another if one of the promise rejects
    //then whole promise rejects.
    console.log(data.map((d) => d[0].capital)); //['Lisbon', 'Islamabad', 'Washington, D.C.']
  } catch (err) {
    console.error(err.message);
  }
};
get3Countries("portugal", "Pakistan", "USA");

//Promise.race: In this first settled Promise wins the race. Whether fulfilled/rejected. We will get only one result.

//Promise.allSettled: It takes an array of promises and returns all the settled Promises irrespective of whether a promise is fulfilled
//or rejected.[ES2020]

//Promise.any:It returns the first fulfilled promise from array of promises and will ignore rejected promises.
//If all Promises rejects then it will throw aggregate error
