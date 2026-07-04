// Dates

let myDate = new Date() // Current date and time

//------ Types of date constructors ------
console.log(myDate); // 2026-01-08T15:40:10.963Z
console.log(myDate.toString()); //Thu Jan 08 2026 21:12:05 GMT+0530 (India Standard Time)
console.log(myDate.toDateString()); // Thu Jan 08 2026
console.log(myDate.toLocaleString()); //8/1/2026, 9:12:05 PM
console.log(typeof myDate); // object

let myCreatedDate = new Date(2020, 0, 25)
console.log(myCreatedDate.toDateString()); // Sat Jan 25 2020

//------ we know myCreatedDate is an object
let myCreateddDate = new Date("2020-01-25")
console.log(myCreateddDate.toDateString()); // Sat Jan 25 2020


// --Time Stamp used in sitiations while designing polls, quizes, To determine who voted first 
let myTimeStamp = Date.now()
console.log(myTimeStamp); // 1704723125456 milliseconds since January 1, 1970
console.log(myCreatedDate); // Sat Jan 25 2020
console.log(myCreatedDate.getTime()); // 1579804200000

// if asked to find in Seconds
console.log(Math.floor(Date.now() / 1000)); // 1704723125




//------ Date Methods ------

let newDate = new Date()
console.log(newDate); // Current date and time
console.log(newDate.getFullYear()); // 2026
console.log(newDate.getMonth());
console.log(newDate.getMonth() + 1); // 1- January, To get correct month add +1
console.log(newDate.getDate());
console.log(newDate.getHours());
console.log(newDate.getMinutes());
console.log(newDate.getSeconds());
console.log(newDate.getMilliseconds());
console.log(newDate.getDay()); // 0- Sunday, 6- Saturday


//---------Using string interpolation---------------
console.log(`Today's Date is: ${newDate.getDate()}/${newDate.getMonth() + 1}/${newDate.getFullYear()}`);
// Today's Date is: 8/1/2026


newDate.toLocaleString('default', {
    weekday: 'long',
    timeZone: 'India',
}); // "Thursday"
newDate.toLocaleString('default', { month: 'short   ' }); // "Jan"
newDate.toLocaleString('default', { month: 'long' }); // "January"