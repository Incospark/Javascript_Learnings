function sayMyName() {
    console.log("Ashish");
}

// sayMyName  // Fn ka Reference yani address

sayMyName() // Fn ka Execution yani output ke liye.


function addTwoNumbers(num1, num2) { // this are (num1,num2) parameters
    console.log(num1 + num2);
}

addTwoNumbers();  //NaN
addTwoNumbers(3, 4);  // 7 | (3,4) are values as an arguments
addTwoNumbers(3, "a");  // 3a
addTwoNumbers(3, null);  // 3

const result1 = addNumbers(3, 5)
console.log("Result kya aaya :", result1)// Undefined


function addNumbers(nums1, nums2) { // this are (num1,num2) parameters
    // let result = nums1 + nums2
    // return result
    return nums1 + nums2 // 9
    console.log("Ashish"); // it will never execute
}


const result = addNumbers(7, 2)
console.log("Result kya aaya ? :", result)// Undefined



// Example 2    
function loginUserMessage(username) {
    if (username === undefined) {  // if (username === undefined) & if (!username) both are same
        console.log("Please Enter a User Name");
        return
    }
    return ` ${username} is just logged in. `
}
//console.log(loginUserMessage("Ashish")) // Ashish
console.log(loginUserMessage()) // Undefined


// **OR 
/*
function loginUserMessage(username) {
    if (!username) {
        console.log("Avoid);
        return
    }
    return ` ${username} is just logged in`
}
//console.log(loginUserMessage("Ashish")) // Ashish
console.log(loginUserMessage()) // Undefined
*/



// Functions with Many Arguments

// For Example: Online Shopping Cart Adds many products wit h different prices and you get the total sum of prices

// ... isi ko rest or spread operator kehete alag alag jagha pr
function calculateCartPrice(...price1) { // ...rest operator
    // yani fn mai * values kese pass hpti hai
    return price1
}
console.log(calculateCartPrice(200, 300, 500)) // 200



function calculateCartPrice2(val1, val2, ...price1) { // ...rest operator
    // yani fn mai * values kese pass hpti hai
    return price1
}
console.log(calculateCartPrice2(200, 300, 500, 2000))
// output: [ 500, 2000 ]

// ** 

const user = {
    name: "Ashish",
    price1: 199
}

function handleObject(anyobject) {
    console.log(`User Name is ${anyobject.name} and Price is ${anyobject.price1}`);
}
// handleObject(user)
handleObject({
    name: "Ashish",
    price1: 399
})

const myNewArray = [200, 300, 400, 500]

function handleArray(getArray) {
    return getArray[2]  // 400
}

// console.log(handleArray(myNewArray))
console.log(handleArray([1000, 2000, 3000, 4000])) // 3000
