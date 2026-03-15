"use strict"  // treat all JS code as newer versio
// alert( 3 + 3 )  // we are using nodejs, not browser 

console.log(3 + 3);
console.log("Ankur");

let name = "Ankur";
let age = 21;
let isLoggedIn = false;  // true

  /*
  Data Types in JavaScript 
  1. Primitive Data Types :
     - Number : 2 to power 53
     - String : "Hello"
     - Boolean : true/false
     - BigInt : 1234567890123456789012345678901234567890n
     - Undefined : no value
     - Null : empty value
     - Symbol : unique identifier

  2. Reference Data Types :
     - Objects : { key: value }
     - Arrays : [1, 2, 3]
     - Functions : function() {}
  */

console.log(typeof undefined)  // undefined
console.log(typeof null)      // object
console.log(typeof 123)       // number
console.log(typeof 123n)      // bigint
console.log(typeof true)      // boolean
console.log(typeof "Ankur")   // string
console.log(typeof Symbol("id")) // symbol
let name1 = "Ankur"
let name2 = "Singh"
let name3 = `Ankur Singh`  // ES6 feature, use backtick (`)

let names = [ "Ankur", "Singh", "Hello", "King", 23, false ]  // array, object type
console.log(typeof names)  // object

// Assignment Operators
let score = 100
console.log("Score is: " + score)
score = 100 * 50
console.log("Score is: " + score)

let userName = "Ankur"          

let pwDsaCourse = 500
let webDevCourse = 1000
let gstOnCourses = 50

console.log("Total Price is: " + (pwDsaCourse + webDevCourse + 2*gstOnCourses))

// arithmetic operators
console.log("Answer is: ", 5+2)  // addition operator
console.log("Answer is: ", 5-2)  // subtraction operator
console.log("Answer is: ", 5*2)  // multiplication operator
console.log("Answer is: ", 5/2)  // division operator
console.log("Answer is: ", 5%2) // modulus operator
console.log("Answer is: ", 2**3) // exponentiation operator
console.log("Answer is: ", ++pwDsaCourse) // increment operator
console.log("Answer is: ", --webDevCourse) // decrement operator
console.log("Answer is: ", pwDsaCourse++) // post increment operator
console.log("Answer is: ", webDevCourse--) // post decrement operator
 
// comparion operators
console.log(pwDsaCourse == webDevCourse)  // false
console.log(pwDsaCourse != webDevCourse)  // true
console.log(pwDsaCourse > webDevCourse)   // false
console.log(pwDsaCourse < webDevCourse)   // true
console.log(pwDsaCourse >= webDevCourse)  // false
console.log(pwDsaCourse <= webDevCourse)  // true

// logical operators
let value1 = true
let value2 = false
let value3 = true
let value4 = false

console.log(value1 && value2)  // false
console.log(value1 && value3)  // true
console.log(value1 || value2)  // true
console.log(value2 || value4)  // false

let IsLoggedIn = true
let cardDetails = true
console.log(IsLoggedIn && cardDetails)  // true

let gmailAccount = true
let emailAccount = false
let githubAccount = true
console.log(gmailAccount || emailAccount || githubAccount)  // true
