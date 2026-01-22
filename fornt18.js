// Store data in localStorage
localStorage.setItem("username", "ruhi");

// Retrieve data from localStorage
let name = localStorage.getItem("username");
console.log(name); // ruhi

// Store data in sessionStorage
sessionStorage.setItem("theme", "dark");

// Retrieve data from sessionStorage
let theme = sessionStorage.getItem("theme");
console.log(theme); // dark
