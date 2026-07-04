// Regular function have their own 'this' context


const user = {
    username: "Ashish",
    price: 999,

    welcomeMsg: function () {
        console.log(`${this.username} , Welcome to this site`); // to reffer current context we use 'this' keyword
        console.log(this); // it will print the current object
    }

}

user.welcomeMsg();  // Ashish , Welcome to this site
user.username = "Neha"
user.welcomeMsg(); // Neha , Welcome to this site


console.log(this) // Output : {}



// **Arrow function does not have its own 'this' context**



// Methord 1  **Function Declaration**   function chai() {}
function chai1() {
    let username = "Ashish";
    console.log(this.username); // Output : undefined bcoz // this works inside and object method not in functions.
}

chai1(); // Output : {}  (global context)



// Methord 2  **Function Expression**   const chai = function () {}
const chai2 = function () {
    let username = "Ashish";
    console.log(this.username); // Output : undefined
}
chai2();



// * Methord 3 **```Arrow function```**    () => {}
const chai = () => {
    let username = "Ashish";
    console.log(this.username); // Output : undefined
}

chai()

// Example 2 : Arrow function to add two numbers

// M1 : Explicit or Regular return Methord
const addTwo = (num1, num2) => {
    return num1 + num2; //**{} brackets use hua toh return lagana hi padega
}
console.log(addTwo(5, 7)); // Output : 12


// M2 : Implicit return Methord
const b = (num1, num2) => num1 + num2
//            OR 
const c = (num1, num2) => (num1 + num2); // **lakin agar parenthesis use karoge toh return lagana nahi padega

console.log(b(1, 7)); // Output : 8
console.log(c(5, 7)); // 12

// Example 3 : Arrow function returning object

// M1 : Without parenthesis
const sumOne = (num1, num2) => { username: "Ashish" }
console.log(sumOne(5, 7)); // Output : undefined  (bcoz {} brackets use hua toh return lagana hi padega)

// M2 : With parenthesis
const sumTwo = (num1, num2) => ({ username: "Ashish" })
console.log(sumTwo(5, 7)); // Output : { username: 'Ashish' }


// Example 4 : Arrow function in array methods
// myArray.forEach (() => {})
// myArray.forEach (() => ())




