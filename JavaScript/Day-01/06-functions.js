// Addition function
function add(a, b) {
    return a + b;
}

console.log("Addition: " + add(10, 20));

// Subtraction function
function subtract(a, b) {
    return a - b;
}

console.log("Subtraction: " + subtract(20, 10));

// Factorial function
function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) {
        return "Enter a non-negative integer";
    }

    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }

    return fact;
}

console.log("Factorial: " + factorial(5));