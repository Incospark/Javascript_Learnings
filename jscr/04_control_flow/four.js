// for in loop

const myObjects = {
    js: 'JavaScript',
    py: 'Python',
    rb: 'Ruby',
    java: 'Java'
}


for (const key in myObjects) {
    console.log(`${key} :->shortcut is for ${myObjects[key]}`)
    //  Output: 
    // js :->shortcut is for JavaScript
    // py :->shortcut is for Python
    // rb :->shortcut is for Ruby
    // java :->shortcut is for Java
}

// for in loop with arrays

const programming = ['js', 'py', 'rb', 'cpp', 'java']

for (const key in programming) {
    console.log(programming[key]);
}

// for in map

// * Maps are not directly iterable using for in loop
const map = new Map();
map.set('IN', 'India');
map.set('USA', "United States of America");
map.set('FR', 'France');
map.set('IN', 'India');

for (const key in map) {
    console.log(key);// it will not work as map is not directly iterable using for in loop
}


