"use strict";
//strict mode helps us to avoid errors and gives errors on using reserved keywords as variable names
// let hasDriversLicense=false;
// const passTest=true;

// if(passTest){
//     hasDriversLicense=true;
// }
// if(hasDriversLicense){
//     console.log('I can drive');
// }

//Functions is a piece of code where we can use again and again

// function logger(){
//     console.log('My name is Harsha');
// }
// logger(); //calling / invoking / running a function

// function fruitProcessor(apples, oranges){
//     const juice=`Juice made with ${apples} apples and ${oranges} oranges`;
//     return juice;
// }
// const mixedjuice=fruitProcessor(3,2);
// console.log(mixedjuice);

//function declaration
// function calcAge1(birthyear){
//     const age=2025-birthyear;
//     return age;
// }
// const age1=calcAge1(2003);
// console.log(age1);

// //function expression
// const calcAge2=function(birthyear){
//     return 2025-birthyear;
// }
// const age2=calcAge2(2003);
// console.log(age2);

// Function declaration can be called before they are defined
// Function expression can't be called before they are defined. This is known as Hoisting

// Arrow functions is simply a special form of functional expression that is shorter and therefore faster to write. It doesn't has this keyword

// const calcAge3= (birthYear)=> 2025-birthYear;
// const age3=calcAge3(2003);
// console.log(age3);

// const yearsUntilRetirement= (birthyear,firstName)=>{
//     const age=2025-birthyear;
//     const retirement=65-age;
//     return `${firstName} retires in ${retirement}`;
// }
// console.log(yearsUntilRetirement(2003, 'Harsha'));

//parameters are placeholders to receive input values.Like local variables of a function.
// const calcAge=function(birthYear){
//     return 2025-birthYear;
// }
// const yearsUntilRetirement= (birthyear,firstName)=>{
//     const age=calcAge(birthyear);
//     const retirement=65-age;
//     if(retirement>0){
//         return retirement;
//     }
//     else{
//         return -1;
//     }
// }
// console.log(yearsUntilRetirement(1950, 'Harsha'));

// const calcAverage=(a,b,c)=> (a+b+c)/3;
// console.log(calcAverage(3,4,5));

// const scoreDolphins=calcAverage(44,23,21);
// const scorekolas=calcAverage(40,23,21);
// console.log(scoreDolphins, scorekolas);

// const checkWinner=function(avgDolphins, avgKolas){
//     if(avgDolphins>=2*avgKolas){
//         console.log(`Dolphins win`);
//     }
//     else if(avgKolas>=2*avgDolphins){
//         console.log('Kolas win');
//     }
//     else{
//         console.log("No one wins!!");
//     }
// }
// checkWinner(scoreDolphins,scorekolas);

//Arrays
// const friends=['Harsha', 'Basha', 'Rohan'];
// console.log(friends);

// console.log(friends[0], friends[2]);
// console.log(friends.length); //returns array length

// //Array is not a primitive datatype
// friends[1]='sathwik'; //arrays are mutable
// console.log(friends);

// const Harsh=['Harsha', 'Vardhan', 2025-2003, 'Programmer', friends];
// console.log(Harsh);

// const calcAge=function(birthyear){
//     return 2037-birthyear;
// }
// const years=[1974,1980,1985,2000];
// const age1=calcAge(years[0]);
// const age2=calcAge(years[1]);
// const age3=calcAge(years[2]);

// const ages=[age1,age2,age3];
// console.log(ages);

//Array methods
// const friends=['Harsha', 'Basha', 'Rohan'];
// friends.push('Jay'); //adds elements to end of array
// friends.unshift('John'); //adds elements to start of array
// friends.pop(); //removes last element of array and returns the removed element
// friends.shift(); //removes first element of array and returns the removed element
// console.log(friends.indexOf('Harsha')); // returns the index of the first occurence of a value in array, or -1 if it is not present
// console.log(friends.indexOf('Bob'));
// console.log(friends.includes('Harsha')); //Determines whether an array includes a certain element, returning true or false as appropriate.
// console.log(typeof friends); //Array is a type of object;

//objects
//The order doesn't matter in objects while retrieving data
//while the order matters in array while retrieving elements

// const harsha={
//     firstName:"Harsha",
//     lastName:"velpumadugu",
//     age:2025-2003,
//     job:"employee",
//     friends:['Harsha','Basha','Rohan']
// };
// console.log(harsha.firstName);
// console.log(harsha['firstName']);
// harsha.location='India';
// harsha['Insta']='har';

// const isInterestedIn=prompt('What do you want to know about Harsha?');

// if(harsha[isInterestedIn]){
//     console.log(harsha[isInterestedIn]);
// }
// else{
//     console.log('wrong request');
// }
// harsha.location='India';
// harsha['Insta']='har';
// console.log(harsha);

//object methods
// const harsha={
//     firstName:"Harsha",
//     lastName:"velpumadugu",
//     birthYear:2003,
//     job:"employee",
//     friends:['Harsha','Basha','Rohan'],
//     hasDriversLicense:true,
//     // calcAge:function(){
//     //     console.log(this);
//     //     return 2025-this.birthYear;
//     // }
//     calcAge:function(){
//         this.age=2025-this.birthYear;
//         console.log(this);
//         return this.age;
//     }
// };
// //this keyword refers to the object calling the method
// console.log(harsha.calcAge());
// console.log(harsha['calcAge']());

// const mark={
//     fullName:"Mark zuckerberg",
//     mass:78,
//     height:1.69,
//     calcBMI:function(){
//         this.bmi=this.mass/this.height**2;
//         return this.bmi;
//     }
// };
// const john={
//     fullName:"John Smith",
//     mass:92,
//     height:1.95,
//     calcBMI:function(){
//         this.bmi=this.mass/this.height**2;
//         return this.bmi;
//     }
// };
// mark.calcBMI();
// john.calcBMI();

// console.log(mark.bmi, john.bmi);

//Loops These are used to repeat automate tasks

// const harsha=[
//     "Harsha",
//     "velpumadugu",
//     2025-2003,
//     "employee",
//     ['Harsha','Basha','Rohan']
// ];
// const types=[];
// for(let i=0;i<harsha.length;i++){
//     console.log(harsha[i], typeof harsha[i]);
//     types[i]=typeof harsha[i];
// }
// console.log(types);

//continue and break
// const types=[];
// for(let i=0;i<harsha.length;i++){
//     console.log(harsha[i], typeof harsha[i]);
//     if(typeof harsha[i] !=='string')
//         continue;
//     types.push(typeof harsha[i]);
// }
// console.log(types);

// for(let i=0;i<harsha.length;i++){
//     if(typeof harsha[i] === 'number'){
//         break;
//     }
//     console.log(harsha[i], typeof harsha[i]);
// }
// const harsha=[
//     "Harsha",
//     "velpumadugu",
//     2025-2003,
//     "employee",
//     ['Harsha','Basha','Rohan']
// ];
// for(let i=harsha.length-1;i>=0;i--){
//     console.log(harsha[i]);
// }
// let rep=1;
// while(rep<=10){
//     console.log(rep);
//     rep++;
// }
