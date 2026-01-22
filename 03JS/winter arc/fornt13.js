// Reusable function
function calculateSum(a, b) {
  return a + b;
}

// Reusable function
function greetUser(name) {
  return "Hello, " + name + "!";
}

// Function scope example
function showScope() {
  let message = "I am inside the function";
  console.log(message);
}

// Global scope
let globalVar = "I am global";

// Calling functions
console.log(calculateSum(5, 10));
console.log(calculateSum(20, 30));

console.log(greetUser("Ari"));
console.log(greetUser("Alina"));

showScope();
console.log(globalVar);
