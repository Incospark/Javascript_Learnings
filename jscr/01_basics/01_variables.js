const accountId = 1256
let accountEmail = "as10938@gmail.com"    // A Varable can also be declaire without using var  or let
/*
    Prefer not to use var , because issue in scope and fun scope...
*/

var accountPassword = "8055"
accountCity = "Rudrapur"
let accountState;

// accountId = 2    X   not Allowed
accountEmail = "bjhdbsbc@jnd.com"
accountPassword = "12345"
accountCity = "ambala"
console.log(accountId);
console.table([accountId, accountPassword, accountCity, accountEmail, accountState]);
console.log([accountId, accountPassword, accountCity, accountEmail, accountState]);

