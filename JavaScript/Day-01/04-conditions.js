// Even or Odd
let n = 10;

if (n % 2 == 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}

// Largest of three numbers
let a = 10;
let b = 25;
let c = 15;

if (a >= b && a >= c) {
    console.log(a + " is largest");
} else if (b >= a && b >= c) {
    console.log(b + " is largest");
} else {
    console.log(c + " is largest");
}

// Student grading
let marks = 85;

if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
} else if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 60) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}