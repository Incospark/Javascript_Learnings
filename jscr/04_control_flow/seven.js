// map and filter

const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// ek ek num ko num bol dete hai 
const newMyNumbers = myNumbers.map((num) => num + 10)
console.log(newMyNumbers);

const newNo = myNumbers
    .map((num) => num * 10)
    .map((num) => num + 1)
    .filter((num) => num >= 40);

console.log(newNo);