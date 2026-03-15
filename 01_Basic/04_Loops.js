

// Conditionals

// age = 18;
// if (age >= 18) {
//   console.log("You are eligible to vote.");
// } else {
//   console.log("You are not eligible to vote.");
// }

let signal = "red";
if(signal == "red") {
  console.log("Stop the car.");
} // condition 1
else if(signal == "yellow") {
  console.log("Prepare to stop.");
} // condition 2
else if(signal == "green") {
  console.log("Go!");
} // condition 3
else {
  console.log("Invalid signal.");
} // last condition


// Switch Case
let user = "Admin";
switch(user){
    case "Admin":
        console.log("You get full access.");
        break;
    case "Subadmin":
        console.log("You get access to create/delete courses.");
        break;
    case "Testprep":
        console.log("You get access to create/delete tests.");
        break;
    case "User":
        console.log("You get access to consume content.");
        break;
}

// Loops ---> for, while, do-while

// for loop
for(let i=1; i<=10; i++){  // initialization, condition, increment/decrement
    console.log(i);
}
// while loop
let j = 1; // initialization
while(j <= 10){ // condition
    console.log(j);
    j++; // increment/decrement
}
// do-while loop
let k = 15; // initialization
do{ // at least one time it will execute
    console.log(k);
    k++; // increment/decrement
}while(k <= 10); // condition

// Ternary OCondition / Terenary Operator  ---> condition ? true : false
let age = 17;
console.log( (age >= 18) ? "You are eligible to vote." : "You are not eligible to vote." );


// break and continue statement
for(let i=1; i<=10; i++){
    if(i == 5){
        break;
    }
    console.log(i);
}

for(let i=1; i<=10; i++){
    if(i == 5){
        continue;
    }
    console.log(i);
}