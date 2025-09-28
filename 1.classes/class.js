class Person {
  
  constructor(name, age) {
    this.name = name; 
    this.age = age;   
  }
  sayHello() {
    return "Hello, my name is " + this.name + " and I am " + this.age + " years old.";
  }
}

let person1 = new Person("John", 25);
console.log(person1.sayHello());
