
let score = "123abc";

console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score);
console.log(typeof valueInNumber);
console.log(valueInNumber);

// "123" ==> 123
// "123abc" ==> NaN
// true => 1; false => 0

let isLoggedIn = 1;

let booleanIsLoggedIn = Boolean(isLoggedIn);
console.log(booleanIsLoggedIn);

// 1 => true; 0 => false
// "" => false
// "Ankur" => true

let someNumber = 44

let stringNumber = String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);