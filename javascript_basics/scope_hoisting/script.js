/* Scope, hoisting, and TDZ examples */

console.log(varValue); // undefined
var varValue = 10;

try {
  console.log(letValue);
} catch (error) {
  console.log(error.name); // ReferenceError
}
let letValue = 20;

if (true) {
  var functionScoped = "I came from var";
  let blockScoped = "I came from let";
  const alsoBlockScoped = "I came from const";

  console.log(blockScoped); // I came from let
  console.log(alsoBlockScoped); // I came from const
}

console.log(functionScoped); // I came from var

function testVar() {
  if (true) {
    var name = "Karteek";
  }

  console.log(name); // Karteek
}

testVar();

function testVarOutside() {
  var outsideName = "Karteek";
}

testVarOutside();

try {
  console.log(outsideName);
} catch (error) {
  console.log(error.name); // ReferenceError
}

function testLetConst() {
  if (true) {
    let city = "Hyderabad";
    const country = "India";

    console.log(city); // Hyderabad
    console.log(country); // India
  }

  try {
    console.log(city);
  } catch (error) {
    console.log(error.name); // ReferenceError
  }

  try {
    console.log(country);
  } catch (error) {
    console.log(error.name); // ReferenceError
  }
}

testLetConst();

function greet() {
  return "Hello from function declaration";
}

console.log(greet());

var greetExpression = function () {
  return "Hello from function expression";
};

console.log(greetExpression());

var nameExample = "global";

function printName() {
  console.log(nameExample); // undefined
  var nameExample = "local";
}

printName();

function printLocalName() {
  var name = "local";
  console.log(name); // local

  name = "2";
  console.log(name); // 2
}

try {
  console.log(name);
} catch (error) {
  console.log(error.name); // ReferenceError
}

printLocalName();

const user = { name: "Karteek" };
user.name = "Ravi";
console.log(user.name); // Ravi

user.age = 25;
console.log(user); // { name: "Ravi", age: 25 }

delete user.name;
console.log(user); // { age: 25 }

// user = { name: "Ravi" }; // TypeError: invalid const reassignment

const numbers = [1, 2, 3];
numbers.push(4);
numbers[0] = 10;
console.log(numbers); // [10, 2, 3, 4]

// numbers = [5, 6]; // TypeError: invalid const reassignment
