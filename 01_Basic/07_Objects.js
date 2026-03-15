let obj = {id: 101, name: "Alice", age: 25};
console.log("Object:", obj);

let emp = new Object();
emp.id = 102;
emp.name = "Bob";
emp.age = 30;
console.log("Employee Object:", emp);

function Emp(i, n, s){
    this.id = i;
    this.name = n;
    this.salary = s;
}

const emp1 = new Emp(103, "Charlie", 50000);
console.log("Employee 1:", emp1);

console.log(emp1.id);
console.log(emp1.name);
console.log(emp1.salary);

emp1.salary = 55000;
emp1["name"] = "Charles";
console.log("Updated Employee 1:", emp1);

delete emp1.age; // age property does not exist
console.log("After deleting age property:", emp1);