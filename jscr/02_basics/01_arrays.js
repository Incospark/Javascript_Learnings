// Arrays

// An array is an object which is a special variable, which can hold more than one value at a time.

// javascript array can hold different types of values like --->  const myArr = [10, 20, 30, 40, 50, 60,true, "hello", 10.5, null, undefined]; 

// js array can hold duplicate values they are also resizable can contain mixed data types
//js array copy operations creates shallow copies.

// ***********Types of Arrays Declaration***************

// 1. Using Array Literal
const myArr = [10, 20, 30, 40, 50, 60];
const myHeros = ['spiderman', 'ironman', 'thor', 'hulk'];
console.log(myArr); // [ 10, 20, 30, 40, 50, 60 ]

// 2. Using Array Constructor
const myArr2 = new Array(10, 20, 60, 90,);
console.log(myArr2); // [ 10, 20, 60, 90 ]








// ***** Accessing and Modifying Array Elements ******


// Accessing array elements using index
console.log(myArr[0]); // 10
console.log(myArr[3]); // 40

// Modifying array elements
myArr[2] = 35;
console.log(myArr); // [ 10, 20, 35, 40, 50, 60 ]

// Shallow copy example
const newArr = myArr;
newArr[0] = 100;
console.log(myArr); // [ 100, 20, 35, 40, 50, 60 ]
console.log(newArr); // [ 100, 20, 35, 40, 50, 60 ]

// Deep copy example using slice
const deepCopyArr = myArr.slice();
deepCopyArr[1] = 200;
console.log(myArr);

// **Methords in arrays**

// 1. push() - adds one or more elements to the end of an array and returns the new length of the array.

myArr.push(70);  // [ 100, 20, 35, 40, 50, 60, 70 ]
myArr.push(80, 90);
console.log(myArr); // [ 100, 20, 35, 40, 50, 60, 70, 80, 90 ]

// 2. pop() - removes the last element from an array and returns that element.
myArr.pop(); // Removs lst element 90.
console.log(myArr); // [ 100, 20, 35, 40, 50, 60, 70, 80 ]

// 3. shift() - removes the first element from an array and returns that removed element.
myArr.shift();
console.log(myArr); // [ 20, 35, 40, 50, 60, 70, 80 ]
// Unshift & shift( adds / drops the element at the beginning)

myArr.unshift(5); // Adds 5 at the beginning
console.log(myArr);// [ 5, 20, 35, 40, 50, 60, 70, 80 ]
myArr.shift(); // removes 5 from the beginning
console.log(myArr); // [ 20, 35, 40, 50, 60, 70, 80 ]

// 4. includes() - determines whether an array includes a certain value among its entries, returning true or false as appropriate.
console.log(myArr.includes(50)); // true
console.log(myArr.includes(100)); // false
console.log(myArr.indexOf(60)); // 4 means found at index 4
console.log(myArr.indexOf(100)); // -1 means not found

// 5. join() - joins all elements of an array into a string.
/*
const newArr= myArr.join();
console.log(myArr); // [ 20, 35, 40, 50, 60, 70, 80 ]
console.log(newArr); // 20,35,40,50,60,70,80
console.log(typeof newArr); // string
*/

// 6. Slice & Splice

// - slice() returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included).
// spliced() - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.
const euArr = [0, 1, 2, 3, 4, 5];
console.log("*A* Original Array ", euArr); // [ 0, 1, 2, 3, 4, 5 ]

// sliced portion

const myn1 = euArr.slice(1, 3); // from index 1 to index 3 (3 not included)
console.log(myn1); // [ 1, 2 ] sliced portion
console.log("*B* Sliced Array ", euArr); // [ 0, 1, 2, 3, 4, 5 ] original array remains unchanged
0
// sliced portion
const myn2 = euArr.splice(1, 3); // removes 3 elements from index 1
console.log("*C* Spliced Array ", euArr); // [ 1, 2, 3 ] removed elements

console.log(myn2); // [ 0, 4, 5 ] original array after splicing















/*
// **6. slice() , splice()**
// - slice()returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included).
// - splice() - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

console.log("-----slice() & splice() methods-----\n");

console.log("Arr before \n  ", myArr); // Array before slice  [ 20, 35, 40, 50, 60, 70, 80 ]

const myn1 = myArr.slice(1, 5); // from index 1 to index 5 (5 not included)
console.log(myn1); // [ 35, 40, 50, 60 ]
console.log("Arr after slice \n ", myArr); // [ 20, 35, 40, 50, 60, 70, 80 ]  original array remains unchanged

const myn2 =myArr.splice(1, 3); // removes 3 elements from index 1
console.log(myn2); // [ 35, 40, 50 ] removed elements

*/
