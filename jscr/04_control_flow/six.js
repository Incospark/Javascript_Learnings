//const coding = ["js", "java", "python", "c++", "ruby"]

// const values = coding.forEach( (item) => {
//     console.log(item)
//     return item
// } );

// console.log(values)


const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// M1: Using concise body by using filters method
const newNums = myNums.filter((num) => num > 4)
console.log(newNums);

// M2: Using block body  same as above with return statement
const newNums2 = myNums.filter((num) => {
    return num > 5;
})
console.log(newNums2);

// M3: Using forEach to achieve the same result
const newNums3 = []
myNums.forEach((num) => {
    if (num > 4) {
        newNums3.push(num)
    }
})
console.log(newNums3);



const books = [
    { title: "Book One", author: "Author One", rating: 4.5 },
    { title: "Book Two", author: "Author Two", rating: 3.8 },
    { title: "Book Three", author: "Author Three", rating: 4.2 },
    { title: "Book Four", author: "Author Four", rating: 4.9 },
    { title: "Book Five", author: "Author Five", rating: 4.1 },
    { title: "Book Six", author: "Author Six", rating: 3.5 },
]

const userBooks1 = books.filter((bk) => bk.rating >= 4.0);

const userBooks2 = books.filter((bk) => {
    return bk.rating >= 3.0 && bk.rating <= 4.0;
});
console.log(userBooks1);
console.log(userBooks2);