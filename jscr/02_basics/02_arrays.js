const marvel_heroes = ["thor", "ironman", "spiderman", "hulk"];
const dc_heros = ["batman", "superman", "flash", "aquaman"];
/*
marvel_heroes.push(dc_heros);
console.log(marvel_heroes[3][1]);

*/

// Concatenating two arrays
const all_heroes = marvel_heroes.concat(dc_heros);
console.log(all_heroes);
// Output: ["thor", "ironman", "spiderman", "hulk", "batman", "superman", "flash", "aquaman"] 

// Best practice to merge 2 arrays. Another way to concatenate arrays using the spread operator
const all_heroes_spread = [...marvel_heroes, ...dc_heros];
console.log(all_heroes_spread);
// Output: ["thor", "ironman", "spiderman", "hulk", "batman", "superman", "flash", "aquaman"]

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const real_anothr_array = another_array.flat(2);
const real_another_array = another_array.flat(Infinity);
// Output: [1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5]
console.log(real_anothr_array);
// Checking if a variable is an array
console.log(Array.isArray("hello")); // false
console.log(Array.from("hello")); // ["h", "e", "l", "l", "o"]
console.log(Array.from({ name: "Ashish" })); // instresting output: [undefined]

let score1 = [10, 20, 30];
let score2 = [40, 50, 60];
let score3 = [70, 80, 90];

console.log(Array.of(score1, score2, score3));
// Output: [[10, 20, 30], [40, 50, 60], [70, 80, 90]]
console.log(Array.of(...score1, ...score2, ...score3));// Flattening the arrays
// Output: [10, 20, 30, 40, 50, 60, 70, 80, 90]