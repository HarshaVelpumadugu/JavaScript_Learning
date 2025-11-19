// let js='amazing';
// if(js==='amazing'){
//     alert('Javascript is FUN!');
// }
// console.log(40+8+23-10);
// let age=30;
// age=31;
// console.log(age); //output:31

// const birthYear=1991; //const can't be reinitialized
// console.log(birthYear);

// //const job; missing initializer in const declaration
// var job='programmer';
// job='Employee'

// //let is block scoped and var is function scoped

// const now=2050;
// const ageMale=now-2003;
// const ageFemale=now-2005;
// console.log(ageMale); //47
// console.log(ageMale*2, ageMale/2, 2**3); //94, 23.5, 8

// const firstName='Harsha';
// const lastName='vardhan';
// console.log(firstName+' '+lastName); //Harsha vardhan

//Assignment operators
// let x=10;
// x+=15; //25 x=x+15;
// x*=4; //100 x=x*4

// x++; //x=x+1 101
// x--; //x=x-1 100

// console.log(x); //100
// console.log(typeof(x)); //number

// //comparision operators
// console.log(ageMale>ageFemale); //true
// console.log(ageFemale>=18); //true

// const isFullAge=ageFemale>=18;

// let x,y; // Here Both x and y are undefined
// x=y=25-10-5;
// console.log(x, y); //10, 10

//console.log((ageMale+ageFemale)/2); //46

// const firstName='Harsha';
// const lastName='vardhan';
// const birthyear=2003;
// const now=2025;
// const job='programmer';

//template literals
// template literals are used to create multiline strings and allows to interpolate variables easily

// const harNew=`I'm ${firstName}, a ${now-birthyear} year old ${job}`;
// console.log(harNew); //I'm Harsha, a 22 year old programmer
// console.log('String with \n\
//     multiple lines'); //String with
//                       // multiple lines
// console.log(`String with
//     multiple lines`); //String with
//                       //multiple lines

// const age=17;
// const isOldEnough=age>=18;

// if(age>=18){
//     console.log('Can start driving license');
// }
// else{
//     console.log(`can't have a driving license`);
// }

// let birthYear=2003;
// let century;
// if(birthYear<=2000){
//    century=20; 
// }
// else{
//     century=21;
// }
// console.log(century); //21;

//Type Conversion and coercion
//Type conversion is where we manually convert from one type to another
//coercion is where javascript automatically converts from one type to another type

//Type Conversion
// const inputYear='2003';
// console.log(Number(inputYear)); //String is converted to number 2003
// console.log(inputYear+22); //200322
// console.log(Number(inputYear)+22); //2025

// console.log(Number('harsha')); //NaN: Not a Number
// console.log(typeof NaN); //number

// console.log(String(22)); //convert a number to String

//type coercion
// console.log('I am '+23+' years old'); // I am 23 years old
// console.log('23'-'10'-3); //10;
// console.log('23'*'2'); //46;
// console.log('23'/'2'); //11.5

// let n='1'+1;
// n-=1;
// console.log(n); //10;

//Truthy and falsy values
// 5 falsy values: 0, '', undefined, null, NaN
// console.log(Boolean(0)); //false
// console.log(Boolean(undefined));//false
// console.log(Boolean('Harsha'));//true
// console.log(Boolean({}));//true
// console.log(Boolean(''));//false

// const money=100;
// if(money){
//     console.log(`Don't spend it all`);
// }
// else{
//     console.log("you should get a job");
// }

// const age=18;
// console.log(18=='18'); //true Loose equality
// console.log(18==='18'); //false strict equality
// console.log(18===18);//true strict equality

// const favNum=Number(prompt("what's your fav number")); //convert String to number
// console.log(favNum);
// console.log(typeof favNum);//number

//Boolean Logic
//Logic Operators: AND, OR, NOT

// const hasDriverLicense=true;
// const hasGoodVision=false;
// console.log(hasDriverLicense && hasGoodVision);

// const shouldDrive=hasDriverLicense && hasGoodVision;
// if(shouldDrive){
//     console.log('he is able to drive');
// }
// else{
//     console.log("he can't able to drive car");
// }

//Switch Statement is used when comparing a single value against multiple possible values

// const day='tuesday';
// switch(day){
//     case 'monday':
//         console.log('Plan Weekly Schedule');
//         console.log('Do coding');
//         break;
//     case 'tuesday':
//         console.log('Prepare DSA');
//         break;
//     case 'wednesday':
//     case 'thursday':
//         console.log('Select the topics and practise the problems');
//         break;
//     case 'friday':
//         console.log('Revise the problems you have done through the week');
//         break;
//     case 'saturday':
//     case 'sunday':
//         console.log('Participate in contests');
//         break;
//     default:
//         console.log('Not a valid day');
// }

//expressions produce a value
//Ternary operator
//const age=23;
//age>=18 ? console.log(`you are an adult`) : console.log(`you aren't a adult`);

//console.log(`I like to drink ${age>=18 ? 'wine' : 'water'}`);

//ES: ECMAScript
//ES5 is released with lot of great features
