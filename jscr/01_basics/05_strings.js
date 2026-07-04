
// Strings mai values key value pairs ke form mein store nahi hote balki index ke form mein store hote hain.
//`````````````````````````````````````````````````
// Decleration Method 1: String Literal
//````````````````````````````````````````````````
const name = "John";
const age = 30;
// const greeting="Hello, " + age + ", " + name + "!";


//````````````````````````````````````````````````````
// Decleration Methord 2: Template Literals (ES6) string interpolation
//`````````````````````````````````````````````````
console.log(`Hello myname is ${name} and I am ${age} years old.`);
//`````````````````````````````````````````````````
// Decleration Method 3: String Object (Not Recommended)
//````````````````````````````````````````````````````

const gamename = new String("Chess");

console.log(gamename[0]);   // C
console.log(gamename.length); // 5
console.log(gamename.toUpperCase()); // CHESS
console.log(gamename.__proto__); // chess
// consol.log(gamename.charAt(2)); // e
// console.log(gamename.indexOf('e'));// 2

const newString = gamename.substring(1, 4); // "hes"

// can use -ve values in slice 
const anotherString = gamename.slice(-4, 2) //
console.log(anotherString); // h

const newStringOne = "  ashish  "
console.log(newStringOne); //
console.log(newStringOne.trim()); // Trim removes start & End spaces works on whitespaces and new lines. 
const url = "https://ashish.com/ashi%20sharma"
console.log(url.replace('%20', '_'))




// ++++++++++++++++++++++++++++++
//---- Split Method ( important ) -----
// ++++++++++++++++++++++++++++++
const gameshame = new String("Grand Theft Auto V");

console.log(gameshame.split('_'))   // [ 'Grand Theft Auto V' ]
console.log(gameshame.split(' '))   // [ 'Grand', 'Theft', 'Auto', 'V' ]

