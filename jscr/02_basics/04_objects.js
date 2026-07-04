// ** Singleton Objects ** //

const tinderUser = new Object();// Singleton Object syntax
const tinderUser2 = {}; // Object Literal Syntax
console.log(tinderUser); // {}
console.log(tinderUser2); // {}


// ** Adding properties to Object ** //
tinderUser.id = "123abc";
tinderUser.name = "Ashish Sharma";
tinderUser.age = 20;
tinderUser.isLoggedIn = false;
// console.log(tinderUser); // { id: '123abc', name: 'Ashish Sharma', age: 20, isLoggedIn: false }

const regularUser = {
    id: "987xyz",
    fullname: {
        userfullname: {
            firstname: "Ashish",
            lastname: "Sharma"
        }
    },
    email: "john@example.com",
    age: 21,
};

console.log(regularUser.fullname);
// { userfullname: { firstname: 'Ashish', lastname: 'Sharma' } }
console.log(regularUser.fullname.userfullname);
// { firstname: 'Ashish', lastname: 'Sharma' }


////////////////////////////////////////////////////
// Accessing nested object properties
///////////////////////////// /////////////////////////
console.log(regularUser.fullname.userfullname.firstname);
// Ashish
console.log(regularUser['fullname']['userfullname']['lastname']);
// Sharma

// Optionals Chaining 
console.log(regularUser?.address?.city); // undefined


const obj1 = {
    1: "one",
    2: "two",
}
const obj2 = {
    true: "yes",
    false: "no",
}
const obj4 = {
    3: "three",
    4: "four",
}

/*
const obj3 = { obj1, obj2 };
console.log(obj3);
// { obj1: { '1': 'one', '2': 'two' }, obj2: { true: 'yes', false: 'no' } }
*/

// *IMP **Merging two objects into a new object using Object.assign**
// Merging two objects using Object.assign
const obj3 = Object.assign({}, obj1, obj2, obj4);
console.log(obj3);
// { '1': 'one', '2': 'two', true: 'yes', false: 'no', '3': 'three', '4': 'four' }


// **Other way of merging two objects using spread operator

// Using spread operator glass liya chor diya glass tuta or spreed operator se sab jod diya
const obj5 = { ...obj1, ...obj2, ...obj4 };
console.log(obj5);
// { '1': 'one', '2': 'two', true: 'yes', false: 'no', '3': 'three', '4': 'four' }


// Merging two objects using Object.assign
const obj6 = Object.assign(obj1, obj2);
console.log(obj6);
// { '1': 'one', '2': 'two', true: 'yes', false: 'no' }

/************************************************** */

// when values fetch from database or external source
// and we are not sure about the structure of object or nested object
// then we use optional chaining to avoid errors

/************************************************** */

// when arrays of objects are there 
const users = [
    {
        id: 1,
        name: "Ashish",
        address: { city: "Delhi" }
    },
    {
        id: 2,
        name: "John",
        address: { city: "New York" }
    },
    {
        id: 3,
        name: "Alice",
        address: { city: "Los Angeles" }
    }
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser)); // [ 'id', 'name', 'age', 'isLoggedIn' ]
console.log(Object.values(tinderUser)); // [ '123abc', 'Ashish Sharma', 20, false ]

console.log(Object.entries(tinderUser));
/* Output
[
  [ 'id', '123abc' ],
  [ 'name', 'Ashish Sharma' ],
  [ 'age', 20 ],
  [ 'isLoggedIn', false ]
] 
  */

console.log(tinderUser.hasOwnProperty('isLoggedIn'))// True
console.log(tinderUser.hasOwnProperty('LoggedIn'))// False


//  ** Objects Destructuring

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "Ashish"
}

// Best practicee to fetch & Print
const { courseInstructor } = course
//const { courseInstructor : instructor } = course // update the keypair name from courseInstructor to instructor  by using : instructor of objects.
console.log(courseInstructor);

// Alternative to fetch and print.
// console.log(course.courseInstructor);

// **Methords to Destructure an object

/*
const navbar = ({ company }) => {

}

navbar(company = "Ashish")



// **  APIs  ***
// Form 1 in json format
{
    "name" : "Ashish",
    "course" : "Javascript",
    "duration" : "45 Hrs"
}

// Form 2 in Array Format
[
    {},
    {},
    {}
]

*/


