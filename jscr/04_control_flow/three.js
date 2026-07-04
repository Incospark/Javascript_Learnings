//* For of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5];

for (const num of arr) {// for (const i of object)
    console.log(num);
}

const greetings = "Hello World";

for (const greet of greetings) {
    console.log(`Each char is : ${greet}`);
}

// * Maps
// map is an object which holds key value pairs and remember the orignal insertion order of the keys. 

const map = new Map();
map.set('IN', 'India');
map.set('USA', "United States of America");
map.set('FR', 'France');
map.set('IN', 'India'); // it will not add duplicate keys only unique values and original insertion order

// console.log(map);

// Iterating over map
for (const key of map) {
    console.log(key);
}

// Array destructuring, alag alag variables mai store karega
for (const [key, value] of map) {
    console.log(`Key is : ${key} and value is : ${value}`);
}

const myobject = {
    'game1': 'NFS',
    'game2': 'FIFA',
    'game3': 'PUBG'
}


// for( const [key, value] of myobject) {
//     console.log(`Key is : ${key} and value is : ${value}`); // ERROR
// }


