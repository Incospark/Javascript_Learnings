const coding = ['js', 'python', 'ruby', 'java', 'c++'];


// it ia a callback fn so it dont hae name only (values)
coding.forEach(function (items) {
    console.log(items);
})

// using arrow function
coding.forEach((items) => {
    console.log(items)
});

// using named function
function printMe(items) {
    console.log(items);
}
// Passing reference of function
coding.forEach(printMe);// Passing reference of function

// using arrow function with all parameters
coding.forEach((items, index, array) => {
    console.log(items, index, array);
})

const myCoding = [
    {
        language: 'javascript',
        languageFileName: 'js'
    },
    {
        language: 'C++',
        languageFileName: 'cpp'
    },
    {
        language: 'python',
        languageFileName: 'py'
    }
]

myCoding.forEach((items) => {
    console.log(items.languageFileName);// arr within object
});