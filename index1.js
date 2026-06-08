// Compare ternary operators with if-else statements.


//ternary:
//Returns a value based on a condition
//one-line expression
//Good for simple conditions


//if else:
//Executes blocks of code
//More verbose
//Better for complex logic
//easy to manage




//if else:
let age = 20;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}


//Ternary :
const agee = 20;
const message = agee >= 18 ? "Adult" : "Minor";
console.log(message);


//Ternary :
//
const number = 17;
const result = number % 2 === 0 ? "Even" : "Odd";
console.log(result);


//if else:
//
let num = 16
if (num % 2 == 0){
    console.log("Even")
}else{
    console.log("Odd")
}