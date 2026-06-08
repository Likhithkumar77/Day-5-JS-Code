// Implement all loop types with practical examples.

//Loops
// 1)For Loop
for (let i = 0; i <= 10; i++) {
    console.log(i)
}

for(let i = 1;i <= 10; i++) {
    console.log("2 X",i,"=",2*i)
}


// 2)While loop
let i = 1
while (i <= 5) {
    console.log(i)
    i++
}

// let password = ""
// while (password !== "1234") {
//     password = prompt("Enter password")
// }
// console.log("Access granted")


// 3)Do while
let j = 1
do {
    console.log(j)
    j++
} while (j < 5);
 
let num = 1331
let temp = num
let rev = 0

do {
    let digit = num % 10
    rev = rev * 10 + digit
    num = Math.floor(num/10)
} while (num > 0);
console.log(temp === rev ? "Palindrome" : "Not Palindrome")


// 4)for in loop
let student = {
    name:"Reahul",
    age:25,
    city :"Delhi"
}

for (let key in student) {
    console.log(key,":",student[key]) 
    
}

//
let arr=[10,15,20,25,30]
for (let i in arr){
    if(arr[i]%2===0){
        console.log(arr[i]+" is Even")
    }else{
        console.log(arr[i]+" is Odd")
    }
}

// 5)for of loop
let arrr = [5,8,11,14]
for (let num of arr){
    if(num % 2 === 0) {
        console.log(num + "is Even");
    }else{
        console.log(num + "is Odd")
    }
}

