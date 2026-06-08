// Create functions with and without parameters


//Function Without Parameters
function showMotivationalQuote() {
    const quotes = ["Push yourself, because no one else will."];

    const randomIndex = Math.floor(Math.random() * quotes.length);
    console.log("Quote:", quotes[randomIndex]);
}
showMotivationalQuote();



//Function With Parameters:
function greetUser(name) {
    console.log(`Hello, ${name}! Welcome back.`);
}
greetUser("Arun");
