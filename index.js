// Create examples using ternary operators.

//
let day = 0
day === 1 ? console.log("Day One"): day === 2 ? console.log("Day Two"): console.log("Day Three")


//
let age = 20
console.log(`You are ${age >= 18 ? "Adult" : "Minor"}`)


//
const isOnline = true;
const status = isOnline ? "Online" : "Offline";
console.log(status)


//
const isPremium = true;
const user = {
  name: "Jason",
  membership: isPremium ? "Premium" : "Basic"
};
console.log(user);