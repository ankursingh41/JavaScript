let emp = {
    id : 101,
    name : "King",
    age : 21
};

let keys = Object.keys(emp);
console.log("Keys of emp object:", keys);

let values = Object.values(emp);
console.log("Values of emp object:", values);

let entries = Object.entries(emp);
console.log("Entries of emp object:", entries);

// Object.seal(emp); // Sealing the emp object
// emp.name = "Queen"; // Modifying name property
// emp.salary = 50000; // Adding new property (will not be added)

emp.age = 18; // Modifying age property
console.log("Modified emp object:", emp);

Object.freeze(emp); // Freezing the emp object
emp.age = 25; // This will not change the age property
delete emp.name; // This will not delete the name property
console.log("After attempting to modify frozen emp object:", emp);