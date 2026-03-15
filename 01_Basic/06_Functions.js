 function greet(){  // No parameters and no return value
    console.log("Hello, World!");
    console.log("Welcome to the JavaScript Functions tutorial.");
 }
 function sqr(x){ // x is a parameter
    return x * x;
 }
 function passMessage(){
   return "I am Happy to learn Full Stack Development from PW Skills!";
 }

//  greet();
//  let a = sqr(5);
//  console.log(a);
//  console.log(passMessage());

//  let newMessage = passMessage() + " Let's start coding.";
//  console.log(newMessage);

function add(x, y){  // function with parameters and return value
   return x + y;
}
let sum = add(10, 20);
console.log("Sum is:", sum);

function add(x = 10, y = 9){ // default parameters
   return x + y;
}
let sum1 = add(); // using default parameters
console.log("Sum with default parameters is:", sum1);

function sumOfAllParameters(){
   let sum = 0;
   for(let i = 0; i < arguments.length; i++) sum += arguments[i];
   return sum;
}
let total = sumOfAllParameters(1, 2, 3, 4, 5);
console.log("Total sum of all parameters is:", total);

// Arrow function
let multiply = (a, b) => a * b;
let product = multiply(5, 4);
console.log("Product is:", product);

//  Anonymous function
let divide = function(a, b){
   return a / b;
};
let quotient = divide(20, 4);
console.log("Quotient is:", quotient);

// IIFE (Immediately Invoked Function Expression)
let result = (function(a, b){
   return a - b;
})(10, 5);

console.log("Result of IIFE is:", result);