// Arrow Function
const add = (a, b) => a + b;
console.log(add(5, 3)); 

// Destructuring (Array)
const numbers = [10, 20, 30];
const [x, y, z] = numbers;
console.log(x, y, z); 

// Destructuring (Object)
const student = {
  name: "araya",
  age: 20,
  course: "JavaScript"
};
const { name, age } = student;
console.log(name, age); 

// Spread Operator (Array)
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); 

// Spread Operator (Object)
const extraInfo = { city: "Delhi" };
const fullStudent = { ...student, ...extraInfo };
console.log(fullStudent);

