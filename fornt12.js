// ---------- IF–ELSE PRACTICE ----------

// 1. Check Even or Odd
let number = 7;
if (number % 2 === 0) {
  console.log(number + " is Even");
} else {
  console.log(number + " is Odd");
}

// 2. Check Age Eligibility
let age = 18;
if (age >= 18) {
  console.log("You are eligible to vote");
} else {
  console.log("You are not eligible to vote");
}

// 3. Grade System
let marks = 75;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 70) {
  console.log("Grade B");
} else if (marks >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}


// ---------- LOOP PRACTICE ----------

// 4. for loop: Print 1 to 5
console.log("Numbers from 1 to 5:");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 5. for loop: Table of 2
console.log("Table of 2:");
let num = 2;
for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}

// 6. while loop
console.log("While loop output:");
let i = 1;
while (i <= 5) {
  console.log("Number:", i);
  i++;
}

// 7. do...while loop
console.log("Do while loop output:");
let j = 1;
do {
  console.log("Value:", j);
  j++;
} while (j <= 5);


// ---------- IF–ELSE WITH LOOP ----------

// 8. Print Even Numbers from 1 to 10
console.log("Even numbers from 1 to 10:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i + " is Even");
  }
}
