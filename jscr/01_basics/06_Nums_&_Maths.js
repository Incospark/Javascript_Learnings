
//++++++++++ Number Object +++++++++++
const score = 400;
const balance = new Number(100);// Creates a Number object
console.log(balance);
console.log(score)

//--------toString means String Format----------------
console.log(balance.toString())// Converts to string  "100"
console.log(balance.toString(2))// Converts to binary string  "1100100"
console.log(balance.toString(8))// Converts to octal string   "144"
console.log(balance.toString(16))// Converts to hexadecimal string  "64"
console.log(balance.toString().length)// Converts to a string based on local language format


//-------toFixed means Decimal Places-----------
console.log(balance.toFixed(1))// Formats to 1 decimal place   100.0
console.log(balance.toFixed(3))// Formats to 3 decimal places   100.000

const otherNumber = 123.8966;

//----------Precision means RoundOFF----------------- 
console.log(otherNumber.toPrecision(4))// Formats to 4 significant digits  123.9
console.log(otherNumber.toPrecision(6))// Formats to 6 significant digits  123.897



//--------toLocaleString means Local Language Format----------------
const hundreds = 1000000
console.log(hundreds.toLocaleString())// Converts to a string based on local language format  1,000,000
console.log(hundreds.toLocaleString('en-IN'));


Number.MAX_VALUE


//++++++++++ Math Object +++++++++++

console.log(Math); // Logs the Math object with its properties and methods
console.log(Math.PI)// 3.141592653589793
console.log(Math.log(1))// 0
console.log(Math.abs(-2)) // 2 // -ve value +ve value bn jata hai or +ve value +ve hi rehta hai
console.log(Math.round(4.7)) // 5
console.log(Math.ceil(4.2)) // 5 // to select top value
console.log(Math.floor(4.9)) // 4 // to select lower value
console.log(Math.min(3, 5, 1, 8, -2)) // -2
console.log(Math.max(3, 5, 1, 8, -2)) // 8
console.log(Math.pow(2, 3)) // 8
console.log(Math.sqrt(16)) // 4
console.log(Math.random()) // Random no will lie b/w 0 and 1  // 0.7193698493054375
console.log((Math.random() * 10) + 1) // Random number between 1 and 10  // 3.5302524342233013

console.log(Math.floor(Math.random() * 10) + 1) // Random number between 1 and 10   // 3
console.log(Math.sin(0)) // 0
console.log(Math.cos(0)) // 1
console.log(Math.tan(0)) // 0
console.log(Math.log10(100)) // 2
console.log(Math.exp(2)) // e^2


const min = 10
max = 20
console.log((Math.floor(Math.random() * (max - min + 1) + min))) // Random number between 10 and 20  //15
// math.random hamme hameha 0 se 1 ke beech me value deti hai toh value 0.1, 0.2 or 0.7 bhe ho sakti hai ab problem kya hai ki jab hum 10 se * kr ke shift toh kr diya left mai lakin ho sakta hai kai baar value aae 0.1 toh math.floor aapko value de dega 0.
// us case ko avoid karne ke liye maine usme +1 add kr diya toh kyuki jo mera minimum case hai ki mujhe jo value chiye wo 1 se to upper ho oor age kitna bhe ho sakta hai toh us case mai maine usse add kr diya.
//Toh mujhe ye value dega 1 se 9 ke beech mai dega, lakin kai baar case aata haihamme value ko MIN or MAX dono ko define karna hai ,  Toh us case mai hamne math.random() ka use kiya hi kiya + hamne usme  10 se * karne ki jagah (max - min + 1) kr diya taki hamme woh range aa jaye jo hamme chiye. or +1 taki 0 case avoid kr du. fir bhe value wahi aa  ja rahi thi toh us case ko avoid karne ke liye maine usme
// Or +  min kr diya taki mera minimum value bhi aa jaye.
// formula = Math.floor(Math.random() * (max - min + 1) + min)
