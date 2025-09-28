let fruits = ["apple", "banana", "orange"];


fruits.push("mango");
console.log("After push:", fruits);


fruits.pop();
console.log("After pop:", fruits);

fruits.shift();
console.log("After shift:", fruits);


fruits.unshift("grape");
console.log("After unshift:", fruits);

console.log("Using forEach:");
fruits.forEach(function(fruit) {
  console.log(fruit);
});


let upperFruits = fruits.map(function(fruit) {
  return fruit.toUpperCase();
});
console.log("Using map:", upperFruits);
