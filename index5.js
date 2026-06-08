//Passing Arguments:
function introduce(name, age) {
    console.log(`My name is ${name} and I am ${age} years old.`);
}

introduce("Rahul", 22);


//Using Default Parameters:
function greet(name = "Guest") {
    console.log(`Welcome, ${name}!`);
}

greet("Anish");
greet();


// Function with default parameters
function createUser(name, age = 18, role = "User") {
    return {
        name,
        age,
        role
    };
}

// Passing all arguments
const user1 = createUser("Leo", 25, "Admin");
//default
const user2 = createUser("Harish");
const user3 = createUser("John", 30);

console.log("User 1:", user1);
console.log("User 2:", user2);
console.log("User 3:", user3);