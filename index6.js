
// arguments Object
function sumNumbers() {
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
    }
    return sum;
}
console.log(sumNumbers(10, 20));           
console.log(sumNumbers(5, 15, 25, 35));    
console.log(sumNumbers(1));              


// Rest Parameters
function sumNumbers(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}
console.log(sumNumbers(10, 20));           
console.log(sumNumbers(5, 15, 25, 35));    