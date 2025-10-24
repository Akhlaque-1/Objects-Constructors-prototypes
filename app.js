// Part 1: Objects

// Assignment 1:

var car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020
};

console.log(car.brand);
console.log(car.model);
console.log(car.year);


// Assignment 2:

car.color = "red";
delete car.year;

console.log(car);


// Assignment 3:

var person = {
  name: "Ali",
  age: 25
};

console.log(person.age);
console.log(person["age"]);


// Assignment 4:

var student = {
  name: "Akhlaque Ahmed",
  marks: 27
};

student.showMarks = function() {
  alert(this.marks);
};


// Assignment 5:

var user = {
  name: "Akhlaque",
  address: {
    city: "Karachi",
    zip: 74600
  }
};


// Assignment 6:

var book = { title: "JS Guide", pages: 200 };

for (var key in book) {
  console.log(key, book[key]);
}


// Assignment 7:

var phone = { brand: "Vivo", camera: "64MP" };

console.log("camera" in phone);


// Assignment 8:

var obj = { a: 1, b: 2, c: 3 };
var count = 0;

for (var key in obj) {
  count++;
}

console.log(count);


// Assignment 9:

var obj = { name: "Ali", age: 20 };
var arr = [];

for (var key in obj) {
  arr.push(key);
}

console.log(arr);


// Assignment 10:

var animal = { type: "Dog", legs: 4 };
var newAnimal = {};

for (var key in animal) {
  newAnimal[key] = animal[key];
}

console.log(newAnimal);

// Part 2: Constructors

// Assignment 1:

function Person(name, age) {
  this.name = name;
  this.age = age;
}


// Assignment 2:

var p1 = new Person("Ali", 20);
var p2 = new Person("Sara", 22);
var p3 = new Person("Ahmed", 18);


// Assignment 3:

function Person(name, age) {
  this.name = name;
  this.age = age;
  this.sayHi = function() {
    alert("Hi, " + this.name);
  };
}


// Assignment 4:

var p1 = new Person("Ali", 20);
var p2 = new Person("Sara", 22);

// p1.sayHi();
// p2.sayHi();


// Assignment 5:

function Person(name, age) {
  this.name = name;
  this.age = age || 18;
}


// Assignment 6:

p1.city = "Karachi";
console.log(p1.city);


// Assignment 7:

function Engine(type) {
  this.type = type;
}

function Car(brand, type) {
  this.brand = brand;
  this.engine = new Engine(type);
}


// Assignment 8:

console.log(p1 instanceof Person);


// Assignment 9:

function Person() {
  return { name: "Custom" };
}


// Assignment 10:

function Student(name, marks) {
  this.name = name;
  this.marks = marks;
}

var students = [
  new Student("Ali", 90),
  new Student("Sara", 85)
];

// Part 3: Prototypes

// Assignment 1:

Person.prototype.greet = function() {
  alert("Hello!");
};


// Assignment 2:

console.log(p1.greet === p2.greet);


// Assignment 3:

Person.prototype.species = "Human";


// Assignment 4:

p1.greet = function() {
  alert("Hi there!");
};


// Assignment 5:

console.log("greet" in p1);


// Assignment 6:

Person.prototype.eat = function() {};
Person.prototype.sleep = function() {};


// Assignment 7:

Car.prototype.getInfo = function() {
  return this.brand + " " + this.year;
};


// Assignment 8:

console.log(p1.getInfo === p2.getInfo);


// Assignment 9:

console.log(p1.constructor === Person);


// Assignment 10:

for (var key in Car.prototype) {
  Dog.prototype[key] = Animal.prototype[key];
}



