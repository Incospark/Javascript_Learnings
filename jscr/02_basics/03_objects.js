// objects can be declaired using obj literals and singleton object
//Object.create



// **object literals Methord**

const mySymbol = Symbol('key1');


const JsUser = {
  name: "Ashish",
  "fullName": "Ashish Sharma", // keys can be string also
  [mySymbol]: "mykey1value", // symbol as key
  mySymbol: "mykey2value", // string as key
  age: 20,
  location: "India",
  email: "ashish@example.com",
  isLoggedIn: false,
  lastLoggedinDays: ["Monday", "Friday"]
}

console.log(JsUser.email);// dot notation
console.log(JsUser["email"]);// bracket notation
console.log(JsUser["fullName"]);// bracket notation for string keys
console.log(JsUser.mySymbol);// mykey2value  ,dot notation for string keys
console.log(JsUser[mySymbol]);// mykey1value ,bracket notation for symbol keys
console.log(typeof JsUser.mySymbol); // string
console.log(typeof JsUser[mySymbol]); // string

// update object properties
JsUser.email = "ashish@123.com"; // update
console.log(JsUser.email);

// Locking the object to prevent further changes

//   Object.freeze(JsUser);
JsUser.email = "asanjscj@gmail.com"; // will not update
console.log(JsUser.email); // ashish@123.com

console.log(JsUser);
/*
{
  name: 'Ashish',
  fullName: 'Ashish Sharma',
  mySymbol: 'mykey2value',
  age: 20,
  location: 'India',
  email: 'ashish@123.com',
  isLoggedIn: false,
  lastLoggedinDays: [ 'Monday', 'Friday' ],
  [Symbol(key1)]: 'mykey1value'
}
*/


// **Functions inside objects
JsUser.greetUser = function () {
  console.log("Hello welcome back!");
}

JsUser.greetUserTwo = function () {
  console.log(`Hello ${this.name}, welcome back!`); // 'this' refers to the current object
  // objjects ke properties ko access krne ke liye 'this' keyword use krte hai
}


console.log(JsUser.greetUser); // [Function: greetUser]
console.log(JsUser.greetUser()); // Hello welcome back!
console.log(JsUser.greetUserTwo()); // Hello Ashish, welcome back!

/*
Hello welcome back!
undefined // because 1 extra console.log is there mtlb 1 extra execution of function hota hai hr baar 

Hello Ashish, welcome back!
undefined
*/