const accountId = 144553   // accountId = 2 ----> not allowed
let accountEmail = "ankur@example.com"
var accountPassword = "12345"   // we will avoid to use var
accountCity = "Banaras"
let accountName

console.log(accountId);
console.log(accountEmail);
console.log(accountPassword);
console.log(accountCity);
console.log(accountName);

/*
  prefer not to use var because of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountName]) 