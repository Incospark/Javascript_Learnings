const promiseOne = new Promise(function (resolve, reject) {
    // Do an async task
    // DB calls, cryptography, networking
    setTimeout(() => {
        console.log('Async Task 1 Started!')
        resolve()
    }, 1000);
})

promiseOne.then(function () {
    console.log("Promise Consumed");
})



new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Async Task 2 Started")
        resolve()
    }, 1000)
}).then(function () {
    console.log("Async 2 Resolved");
})



const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Async Task 3 Started");
        resolve({ username: "Ashish", email: "As1094@gmail.com" })
    }, 1000) // ✅ fixed missing time
})

promiseThree.then(function (user) {
    console.log(user);
})



const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false;
        if (!error) {
            resolve({ username: "Ashish", password: "abc123" })
        } else {
            reject('ERROR: Something went Wrong')
        }
    }, 1000)
})

// ** M1
promiseFour
    .then((user) => {
        console.log(user)
        return user.username
    })
    .then((username) => {
        console.log(username);
    })
    .catch((error) => {
        console.log(error);
    }).finally(() => console.log("The Promise is Either Resolved or Rejected"))





promiseFive = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true;
        if (!error) {
            resolve({ username: "JAvaScript", password: "mnop" })
        } else {
            reject('ERROR: JS went Wrong')
        }
    }, 1000)
})

// ** M2
async function consumePromiseFve() {
    try {
        const response = await promiseFive  // Promisefive is an object so wrapp into var
        console.log(response);
    } catch (error) {
        console.log(error);

    }
}

consumePromiseFve()

// ** ---Methord type 1--------
// async function getAllUsers(params) {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E :", error);
//     }

// }

//getAllUsers()

// ** ---Methord type 2-----
fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => console.log(error));
