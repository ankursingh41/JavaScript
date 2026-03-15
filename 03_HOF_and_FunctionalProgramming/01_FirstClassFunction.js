const powerTwo = (n) => {   // Arrow Function
    return n ** 2;
}

function powerCube(powerTwo, n){
    return powerTwo(n) * n;
}   

console.log(powerCube(powerTwo, 3)); // 27

function sayHello(){
    return () => {
        console.log("Hello Anurag");
    }
}

let guessvalue = sayHello();
console.log(guessvalue); // [Function (anonymous)]
guessvalue(); // Hello Anurag

const higherOrder = n =>{
    const oneFun = m =>{
        const twoFun = p =>{
            return n + m + p;
        }
        return twoFun
    }
    return oneFun
}

higherOrder(2)(3)(4); // 9
console.log(higherOrder(2)(3)(4)); // 9



const myNums = [1, 2, 3, 4, 5];

const sumArray = arr =>{
    let total = 0;
    arr.forEach(function(element) {
        total += element;
    });
    return total;
}
 console.log(sumArray(myNums)); // 15

function oneMoreHello() {
    console.log("Hello Anurag !");
}

setInterval(oneMoreHello, 2000); // Hello Anurag ! (every 2 seconds)
// setTimeout(oneMoreHello, 3000); // Hello Anurag ! (after 3 seconds)