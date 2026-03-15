let a = [12,2,99,100,"Apple","Ankur",true,"Queen"]
console.log(a);

let b = Array(5); // empty array of size 5
console.log(b);

let c = Array(1,2,3,4,5); // array of size 5 with values
console.log(c);
console.log(c[2]); // accessing value at index 2
c[2] = 100; // modifying value at index 2
console.log(c);

c.push(200); // adding value at the end 
console.log(c);

c.pop(); // removing value from the end
console.log(c);

c.shift(); // removing value from the start
console.log(c);
c.unshift(-1); // adding value at the start
console.log(c);  // [-1,2,100,4,5]
console.log(c.slice(1,4)); // slicing the array from index 1 to 3
console.log(c.indexOf(100)); // getting index of value 100
console.log(c.length); // length of the array

let a1 = [1,2,3];
let a2 = [4,5,6];
let a3 = a1.concat(a2); // concatenating two arrays
console.log(a3);
console.log(a1, a2, a3);
a3.reverse(); // reversing the array
console.log(a3);

let a4 = a3.join(" ");
console.log(a4); // converting array to string
