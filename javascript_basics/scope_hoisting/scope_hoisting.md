# Scope, Hoisting, and TDZ

## What It Means

Scope decides where a variable can be accessed.

- Global scope: available everywhere.
- Function scope: available only inside a function.
- Block scope: available only inside `{}`.

Hoisting means JavaScript prepares declarations before the code runs.

Temporal Dead Zone, or TDZ, is the time between entering a scope and initializing a `let` or `const` variable.

## Why Interviewers Ask It

These topics explain many confusing JavaScript output questions. Senior frontend developers must understand why code behaves a certain way, not just memorize the output.

## Basic Example

```js
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError
let b = 20;
```

`var` is hoisted and initialized with `undefined`. `let` and `const` are hoisted too, but they are not initialized until the declaration line runs.

## `var`, `let`, and `const`

```js
if (true) {
  var functionScoped = "var value";
  let blockScoped = "let value";
  const alsoBlockScoped = "const value";
}

console.log(functionScoped); // var value
```

`var` ignores block scope. `let` and `const` respect block scope.

Interview point: prefer `const` by default, use `let` when reassignment is needed, and avoid `var` in modern code.

`var` is function-scoped. This means if `var` is declared inside a function, it is available anywhere inside that function.

```js
function testVar() {
  if (true) {
    var name = "Karteek";
  }

  console.log(name);
}

testVar(); // Karteek
```

Even though `name` was declared inside the `if` block, it is still available outside the block because `var` does not respect block scope.

JavaScript treats it like this:

```js
function testVar() {
  var name;

  if (true) {
    name = "Karteek";
  }

  console.log(name);
}
```

But outside the function, it does not work:

```js
function testVarOutside() {
  var name = "Karteek";
}

console.log(name); // ReferenceError
```

`let` and `const` are block-scoped. This means they are available only inside the nearest `{}` block where they are declared.

```js
function testLetConst() {
  if (true) {
    let city = "Hyderabad";
    const country = "India";

    console.log(city); // Hyderabad
    console.log(country); // India
  }

  console.log(city); // ReferenceError
  console.log(country); // ReferenceError
}

testLetConst();
```

Here, `city` and `country` exist only inside this block:

```js
if (true) {
  // city and country live only here
}
```

Simple difference:

```js
if (true) {
  var a = 10;
  let b = 20;
  const c = 30;
}

console.log(a); // 10
console.log(b); // ReferenceError
console.log(c); // ReferenceError
```

Key interview answer: `var` is available throughout the function where it is declared. `let` and `const` are available only inside the nearest pair of curly braces `{}`.

## Function Hoisting

Function declarations are fully hoisted.

```js
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Function expressions are not usable before assignment.

```js
sayHi(); // TypeError

var sayHi = function () {
  console.log("Hi");
};
```

Here, only the variable `sayHi` is hoisted with `undefined`. The function value is assigned later.

## Common Output Questions

### Question 1

```js
var name = "global";

function printName() {
  console.log(name);
  var name = "local";
}

printName();
```

Output:

```js
undefined
```

Inside the function, `var name` is hoisted to the top of the function and starts as `undefined`.

### Question 2

```js
function printLocalName() {
  var name = "local";
  console.log(name);

  name = "2";
  console.log(name);
}

console.log(name);
printLocalName();
```

Output:

```js
ReferenceError: name is not defined
```

In this example, `name` is declared only inside the function:

```js
function printLocalName() {
  var name = "local";
}
```

Because `var name` is inside `printLocalName()`, it has function scope. That means it can be accessed only inside that function.

This line runs before the function call:

```js
console.log(name);
```

At this point, JavaScript looks for a variable named `name` in the outside/global scope. There is no global `name`, so it throws a `ReferenceError`.

Because the error happens before this line:

```js
printLocalName();
```

the function does not run.

If we remove the outside `console.log(name)`, the function works:

```js
function printLocalName() {
  var name = "local";
  console.log(name);

  name = "2";
  console.log(name);
}

printLocalName();
```

Output:

```js
local
2
```

Here, `name = "2"` updates the same local function variable.

If we want `console.log(name)` outside the function to work, we must declare `name` outside:

```js
var name = "global";

function printLocalName() {
  var name = "local";
  console.log(name);

  name = "2";
  console.log(name);
}

console.log(name); // global
printLocalName(); // local, 2
```

Key point: a variable declared with `var` inside a function is available only inside that function. It does not create a global variable.

### Question 3

```js
let count = 1;

if (true) {
  let count = 2;
  console.log(count);
}

console.log(count);
```

Output:

```js
2
1
```

The block has a separate `count`.

### Question 4

```js
const user = { name: "Karteek" };
user.name = "Ravi";

console.log(user.name);
```

Output:

```js
Ravi
```

`const` prevents reassignment of the variable, but the object can still be mutated.

`const` does not mean the object's values cannot change. It means the variable cannot be reassigned to a completely new value.

This is valid:

```js
const user = { name: "Karteek" };

user.name = "Ravi";
```

Here, we are not replacing `user`. We are only changing a property inside the same object.

Think of `user` as pointing to one object in memory:

```txt
user -> { name: "Karteek" }
```

After this line:

```js
user.name = "Ravi";
```

The same object becomes:

```txt
user -> { name: "Ravi" }
```

But this is invalid:

```js
const user = { name: "Karteek" };

user = { name: "Ravi" }; // TypeError
```

Here, we are trying to make `user` point to a completely new object. `const` does not allow that.

Simple difference:

```js
const user = { name: "Karteek" };

user.name = "Ravi"; // valid
user.age = 25; // valid
delete user.name; // valid

user = { name: "Ravi" }; // invalid
```

Key point: `const` protects the variable binding, not the contents of the object.

For arrays, the same rule applies:

```js
const numbers = [1, 2, 3];

numbers.push(4); // valid
numbers[0] = 10; // valid

numbers = [5, 6]; // invalid
```

`push()` and index update modify the same array, but assigning `[5, 6]` tries to replace the whole array.

## Senior-Level Explanation

JavaScript creates an execution context before running code. During the creation phase, declarations are registered. `var` gets `undefined`; function declarations get the full function; `let` and `const` are known but remain unavailable in the TDZ.

In real projects, this matters when refactoring old code, debugging output questions, and avoiding bugs from accidental `var` leakage.

## Coding Practice

1. Predict outputs for hoisting examples.
2. Convert old `var` code to `let` and `const`.
3. Write examples showing global, function, and block scope.
4. Explain why accessing `let` before declaration throws an error.

## Interview Summary

- Scope controls variable access.
- `var` is function-scoped.
- `let` and `const` are block-scoped.
- `var` is hoisted with `undefined`.
- `let` and `const` are hoisted but stay in the TDZ.
- Function declarations are fully hoisted.
- Function expressions are assigned at runtime.
