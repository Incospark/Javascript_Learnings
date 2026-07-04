// GLOBAL SCOPE
var c = 300;
let b = 700;
let a = 500;
console.log("Global scope a:", a); // 500
// BLOCK SCOPE
if (true) {
    let a = 10;
    const b = 20;
    var c = 30;
    console.log("Inside block a:", a); // 10
    console.log("Inside block b:", b); // 20
    console.log("Inside block c:", c); // 30       ** ***

}

console.log("Outside block a:", a); // 500
console.log(b); // 700
console.log(c); // 30                   ** ***  



// FUNCTION SCOPE
function One() {
    const username = "Ashish"

    function Two() {
        const website = "AshishSharma.com"
        console.log(username); // Ashish
    }
    // console.log(website); // Error: website is not defined globally
    Two()
}
One()


if (true) {
    const username = "Ashish"
    if (username === "Ashish") {
        const website = "AshishSharma.com"
        console.log(username + website); // AshishAshishSharma.com
    }
    //console.log(website); // Error: website is not defined globally
}

//console.log(username); // Error: username is not defined globally