// **  Immediate Invoked Function Expression (IIFE)  **
// yani jese hi aapne fn() likha usko turant hi execute karwana hai

// Global scope  ke pollution se problem hoti hai kaee baar to us global scope ke jo variables ke decleration se bachne ke liye IIFE use kiya jat hai...

// *Normal function
function chai() {
    console.log("Chai is ready!");
}
chai(); // normal function call


// *IIFE

// Named fn() IIFE
(function chai() {  //named iffe
    console.log("Chai is ready!");
})();


(() => {  // unnamed iffe
    console.log(`DB connected to: localhost:2701`);
})();//  do iffe ek sath likhneke liye ; laga dijiye end me

((name) => { // unnamed iffe mai parameter ese krte hai.
    console.log(`DB connected to: localhost:2701 ${name}`);
})('ashishDatabase');
// toh jo bhe isko chai(); execute kr raha hai thaphele usko bs ye parameter de diya -> 'ashishDatabase' toh isliye hamne ('ashishDatabase'); use kiya hai end me
// or isne ((name) => { usko as a argument le liya hai



// chai('ashishDatabse'); // prev ese hi call karte the normal function ko



