// 1: Basic Functions
function hello() {
  console.log("Hello World");
}


function welcome(name) {
  console.log(`Welcome ${name}`);
}


function add(a, b) {
  return a + b;
}


function isEven(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}


function square(num) {
  return num * num;
}


function largest(a, b, c) {
  return Math.max(a, b, c);
}


function showAge(age = 18) {
  console.log(age);
}

function fullName(first, last) {
  return `${first} ${last}`;
}

//2.Section 2: Return & Scope 
// 9
function multiply(a, b, c) {
  return a * b * c;
}

// 10
function scopeDemo() {
  var x = 10;
  let y = 20;
  const z = 30;
  console.log(x, y, z);
}

// 11 Nested function
function outer() {
  function inner() {
    console.log("Inner function");
  }
  inner();
}


let globalVar = "I am global";

function accessGlobal() {
  console.log(globalVar);
}

{
  let a = 5;
}
// console.log(a); // ❌ Error


console.log(a); // undefined
var a = 10;

// console.log(b); ❌ Error
let b = 20;
3.//Section 3: Function Types
// 15 Anonymous
const greet = function(name) {
  console.log("Hello " + name);
};

// 16 Arrow function
const greetArrow = (name) => {
  console.log("Hello " + name);
};

// 17 Single-line arrow
const squareArrow = n => n * n;

// 18 Function expression
const sayHi = function() {
  console.log("Hi");
};
sayHi();

// 19 this comparison
function normalFunc() {
  console.log(this);
}

const arrowFunc = () => {
  console.log(this);
};

// 20 IIFE
(function() {
  console.log("Executed immediately");
})();
4.//Section 4: Callback & Higher Order Functions
// 21
function execute(fn) {
  fn();
}

// 22 Calculator with callbacks
function calc(a, b, operation) {
  return operation(a, b);
}

const addFn = (a, b) => a + b;
const subFn = (a, b) => a - b;
const mulFn = (a, b) => a * b;

// 23 Custom message
function message(fn) {
  console.log("Executing...");
  fn();
}

// 24 Delay using callback
function delay(fn, time) {
  setTimeout(fn, time);
}

// 25 Custom map
function customMap(arr, fn) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(fn(arr[i]));
  }
  return result;
}
5.//Section 5: Currying
// 26
function addCurry(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

// 27 Multiply
const multiplyCurry = a => b => c => a * b * c;

// 28 Greeting
const greetCurry = greet => name => msg =>
  `${greet} ${name}, ${msg}`;

6.//Section 6: Generator Function

// 29
function* messages() {
  yield "Hello";
  yield "Hi";
  yield "Welcome";
}

// 30 Iterate
for (let msg of messages()) {
  console.log(msg);
}

// 31 Infinite generator
function* numbers() {
  let i = 1;
  while (true) {
    yield i++;
  }
}
7.//Section 7: Spread Operator
// 32 Merge arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = [...arr1, ...arr2];

// 33 Clone object
const obj = { name: "John", age: 20 };
const newObj = { ...obj, age: 25 };

// 34 Merge multiple arrays
const finalArr = [...arr1, ...arr2, 5, 6];
8.//Section 8: Rest Operator
// 35 Sum unlimited args
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

// 36 Store extra args
function showArgs(a, b, ...rest) {
  console.log(rest);
}

// 37 Max value
function maxValue(...nums) {
  return Math.max(...nums);
}
9.//Section 9: Switch Case
// 38 Day name
function getDay(day) {
  switch(day) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid";
  }
}

// 39 Calculator
function calculator(a, b, op) {
  switch(op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    default: return "Invalid";
  }
}

// 40 Grade system
function grade(score) {
  switch(true) {
    case (score >= 90): return "A";
    case (score >= 75): return "B";
    case (score >= 50): return "C";
    default: return "Fail";
  }
}