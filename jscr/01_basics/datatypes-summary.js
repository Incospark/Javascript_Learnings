// --------Primitive Data Types------

const { use } = require("react")

// 7 Types : Str , num , Boolean , null , undefined , symbol , BigInt

const name = "Ashish Sharma"  // String 
const score = 100     // Number
const scoreValue = 100.33 // Number DECIMAL
const isLoggedInd = false    // Boolean
const outdisdeTemp = null // Value is Null
let userEmail;// Value id Undefined

// console.log(typeof outdisdeTemp);//object
// console.log(typeof scoreValue);// number

const id = Symbol('123')
const ansotherId = Symbol('123')
console.log(id === ansotherId);// false

const bigNumber = 12121212121n  // use n in last to catch bigint
console.log(typeof bigNumber);//Bigint






//---- Reference Type (Non Primitive)-----

// Array, Objects, functions
const heros = ["shaktriman", "jadu", "krish"] //  Arrays

let myObject = {  // Objects mai values hai 
    name: "Ashish sharma", // Key : Value pairs
    age: 22, // Key : Value pairs
}

const myfunction = function () {    // Functions
    console.log("Hn hn mere Sourth ke Hero")

}
console.log(myfunction());  // Hn hn mere Sourth ke Hero
console.log(typeof myObject);// object





// ++++++++++++++++++++++++++++++

//--------Stack ( primitive )   ,    Heap ( non primitive )----------

// ++++++++++++++++++++++++++++++


// Stack ( primitive ) - Copy of value is created
// Heap ( non primitive ) - Reference of value is created

// stack store krta hai primitive data types ko(variables) , aur heap store krta hai non primitive data types ko (objects , arrays , functions)

let myashishname = "Ashish Sharma"
let anothername = myashishname
console.log(anothername); // Ashish Sharma

anothername = "Mohit Kumar"
console.log(anothername); // Mohit Kumar
console.log(myashishname); // Ashish Sharma
let userOne = {
    name: "Ashish Sharma",
    age: 22,
    email: "ashishsharma@example.com",
    upiID: "ashish@oksbi",
}
// Copying the reference of userOne to userTwo
let userTwo = userOne

userTwo.age = 56,
    userTwo.email = "imashish@gmail.com"


// Same values in Both userOne and userTwo reflect the changes made to userTwo

console.log(userTwo); // { name: 'Ashish Sharma', age: 56, email: 'imashish@gmail.com', upiID: 'ashish@oksbi' }
console.log(userOne); // { name: 'Ashish Sharma', age: 56, email: 'imashish@gmail.com', upiID: 'ashish@oksbi' }


