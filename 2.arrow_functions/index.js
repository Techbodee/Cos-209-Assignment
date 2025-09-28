function addNumbers(a, b) {
  return a + b;
}

console.log("Normal function:", addNumbers(5, 3));


let addNumbersArrow = (a, b) => {
  return a + b;
};

console.log("Arrow function:", addNumbersArrow(5, 3));


let multiply = (x, y) => x * y;

console.log("Multiply with arrow function:", multiply(4, 6));
