# JavaScript Interview Quick Review

Use this file for fast revision before an interview. The goal is simple: read the question, remember the answer, and revise the code pattern.

## 1. JavaScript Basics

### What is JavaScript?

JavaScript is a high-level, interpreted programming language used mainly to build interactive web applications. It runs in browsers and also on servers using Node.js.

Interview point: JavaScript is single-threaded, dynamically typed, and supports first-class functions.

### Is JavaScript single-threaded?

Yes. JavaScript has one main call stack, so it executes one piece of synchronous code at a time.

Async behavior is handled using browser or Node APIs, callback queue, microtask queue, and the event loop.

### What is dynamic typing?

Dynamic typing means a variable can hold different types of values at different times.

```js
let value = 10;
value = "JavaScript";
value = true;
```

Interview point: JavaScript checks types at runtime, not compile time.

### What are primitive data types?

Primitive types:

- `string`
- `number`
- `boolean`
- `undefined`
- `null`
- `symbol`
- `bigint`

Example:

```js
const name = "Asha";
const age = 25;
const isActive = true;
const city = undefined;
const salary = null;
```

### What is the difference between `null` and `undefined`?

`undefined` means a variable has been declared but no value has been assigned.

`null` means an intentional empty value.

```js
let a;
let b = null;

console.log(a); // undefined
console.log(b); // null
```

Best interview answer: `undefined` is usually assigned by JavaScript. `null` is usually assigned by the developer.

### What is the difference between primitive and reference values?

Primitive values are compared by value. Objects and arrays are compared by reference.

```js
console.log(10 === 10); // true
console.log({} === {}); // false
console.log([] === []); // false
```

Each object or array literal creates a new memory reference.

## 2. Variables

### Difference between `var`, `let`, and `const`

`var` is function-scoped.

`let` and `const` are block-scoped.

`const` cannot be reassigned.

```js
var a = 10;
let b = 20;
const c = 30;
```

Interview answer:

```txt
Use const by default, use let when reassignment is needed, avoid var in modern JavaScript.
```

### Can a `const` object be changed?

Yes. `const` prevents reassignment, but it does not make the object immutable.

```js
const user = { name: "Asha" };
user.name = "Ravi";

console.log(user.name); // Ravi
```

This is not allowed:

```js
user = {}; // TypeError
```

### What is block scope?

Block scope means a variable is available only inside `{}`.

```js
if (true) {
  let message = "hello";
}

console.log(message); // ReferenceError
```

## 3. Type Coercion

### What is type coercion?

Type coercion means JavaScript automatically converts one type to another.

```js
console.log("5" + 2); // "52"
console.log("5" - 2); // 3
```

With `+`, if one value is a string, JavaScript does string concatenation.

With `-`, JavaScript converts values to numbers.

### Difference between `==` and `===`

`==` compares after type conversion.

`===` compares value and type.

```js
console.log(5 == "5"); // true
console.log(5 === "5"); // false
```

Best interview answer: use `===` to avoid unexpected type coercion.

### Common coercion outputs

```js
console.log(Boolean("")); // false
console.log(Boolean("hello")); // true
console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true
```

Interview point: empty arrays and empty objects are truthy.

## 4. Functions

### What are first-class functions?

Functions are first-class citizens in JavaScript. They can be stored in variables, passed as arguments, and returned from other functions.

```js
function greet() {
  return "Hello";
}

const fn = greet;
console.log(fn()); // Hello
```

### What is a callback function?

A callback is a function passed as an argument to another function.

```js
function processUser(name, callback) {
  callback(name);
}

processUser("Asha", function (name) {
  console.log(name);
});
```

Callbacks are common in events, timers, array methods, and async code.

### Function declaration vs function expression

Function declarations are hoisted.

```js
sayHello(); // Hello

function sayHello() {
  console.log("Hello");
}
```

Function expressions are not usable before initialization.

```js
sayHi(); // ReferenceError

const sayHi = function () {
  console.log("Hi");
};
```

### Arrow function vs normal function

Arrow functions do not have their own `this`.

Normal functions get `this` based on how they are called.

```js
const user = {
  name: "Asha",
  regular() {
    return this.name;
  },
  arrow: () => this?.name,
};

console.log(user.regular()); // Asha
console.log(user.arrow()); // undefined
```

Best interview answer: avoid arrow functions as object methods when you need `this`.

## 5. Scope and Hoisting

### What is scope?

Scope decides where a variable can be accessed.

Types:

- Global scope
- Function scope
- Block scope
- Lexical scope

### What is lexical scope?

Lexical scope means a function can access variables from the place where it was created.

```js
const language = "JavaScript";

function printLanguage() {
  console.log(language);
}

printLanguage(); // JavaScript
```

### What is hoisting?

Hoisting means JavaScript moves declarations to the top of their scope during the creation phase.

```js
console.log(a); // undefined
var a = 10;
```

For `let` and `const`:

```js
console.log(b); // ReferenceError
let b = 20;
```

Interview point: `let` and `const` are hoisted but stay in the temporal dead zone until initialization.

### What is temporal dead zone?

The temporal dead zone is the time between entering a scope and the actual initialization of a `let` or `const` variable.

```js
console.log(value); // ReferenceError
let value = 10;
```

## 6. Closures

### What is a closure?

A closure is a function that remembers variables from its outer lexical scope even after the outer function has finished executing.

```js
function outer() {
  let count = 0;

  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();

console.log(counter()); // 1
console.log(counter()); // 2
```

Best interview answer: closures are used for private variables, callbacks, debounce, memoization, and function factories.

### Are closed-over variables copied?

Usually no. Closures keep a reference to the variable.

```js
function outer() {
  let value = 10;

  return function () {
    value++;
    return value;
  };
}
```

The same `value` is reused across calls.

### Private variable using closure

```js
function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
      return count;
    },
    getCount() {
      return count;
    },
  };
}

const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.getCount()); // 1
console.log(counter.count); // undefined
```

### Closure loop output with `var`

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

Output:

```js
3
3
3
```

Reason: `var` is function-scoped, so all callbacks share the same `i`.

### Closure loop output with `let`

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

Output:

```js
0
1
2
```

Reason: `let` creates a new binding for each loop iteration.

### Closure problems and fixes

Common problem with `var`:

```js
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

Output:

```js
4
4
4
```

Reason:

```txt
var is function-scoped.
All callbacks share the same i.
By the time callbacks run, the loop has finished and i is 4.
```

Fix with `let`:

```js
for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

Output:

```js
1
2
3
```

Fix with IIFE:

```js
for (var i = 1; i <= 3; i++) {
  (function (currentValue) {
    setTimeout(() => console.log(currentValue), 1000);
  })(i);
}
```

Interview answer:

```txt
The common closure problem is that closures remember variables from lexical scope. In loops with var, all callbacks share the same variable, so they print the final value. Use let or IIFE to create a separate binding per iteration.
```

### Closures and garbage collection

Closures can keep variables alive longer than expected.

```js
function createHandler() {
  const largeData = new Array(100000).fill("data");

  return function handleClick() {
    console.log(largeData.length);
  };
}

let handler = createHandler();
handler(); // 100000

handler = null;
```

`largeData` stays in memory while `handler` still references the returned function.

After:

```js
handler = null;
```

the function is no longer reachable, so the closure and `largeData` can be garbage collected.

Interview answer:

```txt
Closures are related to garbage collection because a closure keeps its lexical environment alive. If a closed-over variable is still reachable through a function, it will not be garbage collected. This is useful for private state, but long-lived closures can cause memory leaks if they keep large unused data.
```

## 7. Currying

### What is currying?

Currying transforms a function with multiple arguments into nested functions that receive arguments one by one.

```js
function curriedAdd(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(curriedAdd(1)(2)(3)); // 6
```

Arrow function version:

```js
const add = (a) => (b) => (c) => a + b + c;

console.log(add(1)(2)(3)); // 6
```

Interview point: currying works because each inner function remembers previous arguments using closure.

### Partial application

```js
const multiply = (a) => (b) => a * b;

const double = multiply(2);

console.log(double(5)); // 10
```

Here, `double` remembers `a = 2`.

### Infinite currying

```js
function sum(a) {
  return function (b) {
    if (b === undefined) {
      return a;
    }

    return sum(a + b);
  };
}

console.log(sum(1)(2)(3)(4)()); // 10
```

The empty call `()` stops the chain.

## 8. `this`, `call`, `apply`, and `bind`

### What is `this`?

`this` is a special keyword whose value depends on how a function is called.

```js
const user = {
  name: "Asha",
  sayName() {
    return this.name;
  },
};

console.log(user.sayName()); // Asha
```

In `user.sayName()`, `this` refers to `user`.

### What happens when a method is assigned to another variable?

```js
const user = {
  name: "Asha",
  sayName() {
    return this.name;
  },
};

const fn = user.sayName;

console.log(fn()); // undefined
```

Reason: the function is no longer called as `user.sayName()`.

### Difference between `call`, `apply`, and `bind`

`call` immediately calls the function and passes arguments one by one.

`apply` immediately calls the function and passes arguments as an array.

`bind` returns a new function with fixed `this`.

```js
function introduce(city, role) {
  return `${this.name} from ${city} works as ${role}`;
}

const person = { name: "Asha" };

console.log(introduce.call(person, "Hyderabad", "Developer"));
console.log(introduce.apply(person, ["Pune", "Engineer"]));

const boundIntroduce = introduce.bind(person);
console.log(boundIntroduce("Bengaluru", "Lead"));
```

### Realtime uses of `call` and `apply`

Use `call` and `apply` when you want to run a function immediately with a specific `this`.

```txt
call  -> arguments one by one
apply -> arguments as an array
```

Method borrowing:

```js
const user = {
  name: "Asha",
  introduce(city, role) {
    return `${this.name} from ${city} works as ${role}`;
  },
};

const employee = {
  name: "Ravi",
};

console.log(user.introduce.call(employee, "Hyderabad", "Developer"));
// Ravi from Hyderabad works as Developer
```

Same with `apply`:

```js
const args = ["Pune", "Engineer"];

console.log(user.introduce.apply(employee, args));
// Ravi from Pune works as Engineer
```

Reusable utility function:

```js
function getProfile(label) {
  return `${label}: ${this.name} - ${this.role}`;
}

const admin = { name: "Meera", role: "Admin" };
const customer = { name: "Kiran", role: "Customer" };

console.log(getProfile.call(admin, "Profile"));
console.log(getProfile.call(customer, "Profile"));
```

Array-like object conversion:

```js
function printArguments() {
  const args = Array.prototype.slice.call(arguments);
  console.log(args);
}

printArguments("React", "JavaScript", "CSS");
```

Older `apply` pattern:

```js
const numbers = [10, 50, 20];

console.log(Math.max.apply(null, numbers)); // 50
```

Modern way:

```js
console.log(Math.max(...numbers)); // 50
```

Arrow function warning:

```js
const showName = () => {
  console.log(this.name);
};

showName.call({ name: "Asha" }); // undefined
```

Interview answer:

```txt
call and apply immediately invoke a function with a specific this value. call passes arguments individually, while apply passes arguments as an array. They are useful for method borrowing, reusable utility functions, custom handler context, array-like objects, and older patterns like Math.max.apply.
```

## 9. Objects

### What is an object?

An object stores data in key-value pairs.

```js
const user = {
  name: "Asha",
  age: 25,
};
```

### Dot notation vs bracket notation

Use dot notation when the key is fixed.

Use bracket notation when the key is dynamic.

```js
const key = "name";
const user = { name: "Asha" };

console.log(user.name); // Asha
console.log(user[key]); // Asha
```

### Why does `{}` === `{}` return false?

Objects are compared by reference, not by content.

```js
console.log({} === {}); // false
```

Each `{}` creates a new object in memory.

### Shallow copy vs deep copy

Shallow copy copies only the first level. Nested objects are still shared by reference.

```js
const user = {
  name: "Asha",
  address: { city: "Hyderabad" },
};

const copy = { ...user };

copy.name = "Ravi";
copy.address.city = "Pune";

console.log(user.name); // Asha
console.log(user.address.city); // Pune
```

`name` is copied separately, but `address` is shared.

Visual:

```txt
user.address ─┐
              ├── same nested object
copy.address ─┘
```

Deep copy copies nested objects too.

```js
const deepCopy = structuredClone(user);

deepCopy.address.city = "Bengaluru";

console.log(user.address.city); // Pune
console.log(deepCopy.address.city); // Bengaluru
```

Array shallow-copy example:

```js
const users = [
  { name: "Asha", city: "Hyderabad" },
  { name: "Ravi", city: "Pune" },
];

const copiedUsers = [...users];

copiedUsers[0].city = "Bengaluru";

console.log(users[0].city); // Bengaluru
```

The array is copied, but the objects inside are still shared.

Correct immutable update:

```js
const updatedUsers = users.map((user, index) => {
  if (index === 0) {
    return {
      ...user,
      city: "Bengaluru",
    };
  }

  return user;
});
```

Interview point: spread syntax and `Object.assign()` create shallow copies. `structuredClone()` can create deep copies for many normal data structures. `JSON.parse(JSON.stringify(obj))` is an older deep-copy trick, but it loses functions, `undefined`, `Date`, `Map`, and `Set`.

Best interview answer:

```txt
A shallow copy copies only the first level of an object or array. Nested objects are still shared by reference. A deep copy copies nested objects also, so changes in the copy do not affect the original.
```

### `Object.keys`, `Object.values`, and `Object.entries`

```js
const marks = {
  html: 85,
  css: 80,
  js: 90,
};

console.log(Object.keys(marks)); // ["html", "css", "js"]
console.log(Object.values(marks)); // [85, 80, 90]
console.log(Object.entries(marks)); // [["html", 85], ["css", 80], ["js", 90]]
```

### `Object.hasOwn`

```js
const user = {
  name: "Asha",
};

console.log(Object.hasOwn(user, "name")); // true
```

Use this when you need to check whether a property belongs directly to the object.

### Object freeze

`Object.freeze()` prevents adding, deleting, or updating top-level properties.

```js
const config = Object.freeze({
  theme: "dark",
  user: {
    role: "admin",
  },
});

config.user.role = "guest";

console.log(config.user.role); // guest
```

Interview point: `Object.freeze()` is shallow.

## 10. Arrays

### What is an array?

An array stores ordered values using numeric indexes.

```js
const numbers = [10, 20, 30];

console.log(numbers[0]); // 10
```

### `map` vs `filter` vs `reduce`

`map` transforms every item and returns a new array.

```js
const result = [1, 2, 3].map((num) => num * 2);
console.log(result); // [2, 4, 6]
```

`filter` keeps matching items.

```js
const result = [10, 15, 20].filter((num) => num >= 15);
console.log(result); // [15, 20]
```

`reduce` builds one final value.

```js
const total = [10, 20, 30].reduce((sum, num) => sum + num, 0);
console.log(total); // 60
```

### Mutating vs non-mutating methods

Mutating methods:

- `push`
- `pop`
- `shift`
- `unshift`
- `splice`
- `sort`
- `reverse`
- `fill`

Non-mutating methods:

- `map`
- `filter`
- `reduce`
- `slice`
- `concat`
- `includes`
- `find`
- `some`
- `every`
- `flat`

### `slice` vs `splice`

`slice` returns a copy and does not mutate.

```js
const arr = [1, 2, 3, 4];
console.log(arr.slice(1, 3)); // [2, 3]
console.log(arr); // [1, 2, 3, 4]
```

`splice` changes the original array.

```js
const arr = [1, 2, 3, 4];
arr.splice(1, 2);
console.log(arr); // [1, 4]
```

### Why does numeric sort need a compare function?

By default, `sort()` converts values to strings.

```js
const scores = [100, 25, 7, 80];

scores.sort();
console.log(scores); // [100, 25, 7, 80]
```

Correct numeric sort:

```js
scores.sort((a, b) => a - b);
console.log(scores); // [7, 25, 80, 100]
```

## 11. Prototypes and Classes

### What is prototype?

Every JavaScript object has an internal link to another object called its prototype. JavaScript uses the prototype chain to find missing properties.

```js
const animal = {
  eats: true,
};

const dog = Object.create(animal);

console.log(dog.eats); // true
```

### What is prototype chain?

If a property is not found on an object, JavaScript searches its prototype, then the prototype's prototype, until it reaches `null`.

### Class example

```js
class User {
  constructor(name) {
    this.name = name;
  }

  sayName() {
    return this.name;
  }
}

const user = new User("Asha");
console.log(user.sayName()); // Asha
```

Interview point: JavaScript classes are syntax over prototype-based inheritance.

### Real project use of prototypes

Prototypes are used to share methods between objects instead of copying the same method for every object.

```js
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function () {
  return `Hello, ${this.name}`;
};

const user1 = new User("Asha");
const user2 = new User("Ravi");

console.log(user1.sayHello()); // Hello, Asha
console.log(user2.sayHello()); // Hello, Ravi
```

`sayHello` exists once on `User.prototype`, and both objects reuse it.

Interview answer:

```txt
Prototypes are used for shared methods, prototype chain lookup, built-in methods like Array.prototype.map, polyfills, libraries, and class behavior behind the scenes.
```

### What is a polyfill?

A polyfill is fallback code that adds a missing modern JavaScript feature in older environments.

Example polyfill:

```js
if (!Array.prototype.includes) {
  Array.prototype.includes = function (searchValue) {
    for (let i = 0; i < this.length; i++) {
      if (this[i] === searchValue) {
        return true;
      }
    }

    return false;
  };
}
```

Important point:

```txt
Only add the polyfill if the feature does not already exist.
```

Common examples:

- `Array.prototype.includes`
- `Promise`
- `fetch`
- `Object.assign`
- `String.prototype.startsWith`

### How React apps handle polyfills

React itself does not directly solve polyfills. React apps usually rely on build tools and polyfill libraries.

Common tools:

- Babel
- Vite
- Webpack
- Next.js
- `core-js`
- `regenerator-runtime`
- `browserslist`

Babel converts modern syntax:

```js
const greet = (name) => `Hello ${name}`;
```

into older syntax:

```js
var greet = function (name) {
  return "Hello " + name;
};
```

But missing browser APIs may still need polyfills.

Interview answer:

```txt
React apps usually handle polyfills through Babel/build tools, browserslist, and libraries like core-js. Babel transpiles syntax, while polyfills provide missing browser APIs such as Promise, fetch, Object.assign, or Array.prototype.includes.
```

## 12. Async JavaScript

### How JavaScript executes code

JavaScript execution has two main phases:

```txt
1. Creation phase
2. Execution phase
```

During creation phase:

```txt
var variables -> stored as undefined
function declarations -> stored as full functions
```

During execution phase:

```txt
Code runs line by line.
Function calls go onto the call stack.
Finished functions are removed from the call stack.
```

Visual:

```txt
Global Execution Context
├── Memory / Creation Phase
└── Code / Execution Phase
```

Call stack example:

```txt
Call Stack
┌───────────────┐
│ add()         │
├───────────────┤
│ calculate()   │
├───────────────┤
│ Global        │
└───────────────┘
```

Async runtime visual:

```txt
JavaScript Runtime

Call Stack <-> Event Loop <-> Callback Queue

Web APIs:
setTimeout, DOM events, fetch
```

Promise callbacks go to the microtask queue.

Timer callbacks go to the callback queue.

Microtasks run before timer callbacks.

Interview answer:

```txt
JavaScript creates a global execution context, allocates memory in the creation phase, then executes code line by line. Function calls are pushed to the call stack and popped when done. Async work is handled by Web APIs, callbacks wait in queues, and the event loop moves them to the call stack when it is empty. Promise microtasks run before setTimeout callbacks.
```

### Synchronous vs asynchronous code

Synchronous code runs line by line.

Asynchronous code can start now and finish later.

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
```

Output:

```js
A
C
B
```

### What is the event loop?

The event loop checks whether the call stack is empty. If it is empty, it moves waiting callbacks from queues into the call stack.

Interview answer: the event loop connects the call stack, Web APIs, callback queue, microtask queue, and execution.

### Microtask queue vs callback queue

Promise callbacks go to the microtask queue.

`setTimeout` callbacks go to the callback queue.

Microtasks run before callback queue tasks.

```js
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:

```js
A
D
C
B
```

### What is a Promise?

A Promise represents a future value.

States:

- `pending`
- `fulfilled`
- `rejected`

```js
const promise = new Promise((resolve, reject) => {
  resolve("Success");
});

promise.then((result) => console.log(result));
```

### `async` and `await`

`async` functions always return a Promise.

`await` pauses execution inside the async function until the Promise settles.

```js
async function getData() {
  const result = await Promise.resolve("Data loaded");
  return result;
}

getData().then((data) => console.log(data));
```

### `Promise.all`

`Promise.all` runs promises in parallel and fails fast if any promise rejects.

```js
const result = await Promise.all([
  Promise.resolve(1),
  Promise.resolve(2),
]);

console.log(result); // [1, 2]
```

### `Promise.allSettled`

`Promise.allSettled` waits for all promises, whether they resolve or reject.

```js
const result = await Promise.allSettled([
  Promise.resolve("success"),
  Promise.reject("error"),
]);

console.log(result);
```

### `Promise.race`

`Promise.race` returns the result of the first settled promise.

```js
const result = await Promise.race([
  Promise.resolve("first"),
  Promise.resolve("second"),
]);

console.log(result); // first
```

## 13. DOM and Browser

### What is the DOM?

The DOM is a tree-like representation of an HTML document. JavaScript can use the DOM to read and update the page.

```js
const title = document.querySelector("h1");
title.textContent = "Hello JavaScript";
```

### Event bubbling

Event bubbling means an event starts from the target element and moves upward to its parent elements.

```js
child.addEventListener("click", () => {
  console.log("child clicked");
});

parent.addEventListener("click", () => {
  console.log("parent clicked");
});
```

Clicking the child can trigger both handlers.

### Event delegation

Event delegation means adding one event listener to a parent and handling events from child elements.

```js
list.addEventListener("click", (event) => {
  if (event.target.matches("li")) {
    console.log(event.target.textContent);
  }
});
```

Interview point: event delegation is useful for dynamic lists and performance.

### `event.preventDefault()` vs `event.stopPropagation()`

`preventDefault()` stops the browser's default behavior.

`stopPropagation()` stops the event from bubbling further.

## 14. Performance Patterns

### Debounce

Debounce delays execution until the user stops triggering the event for a given time.

```js
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
```

Use debounce for search input, resize events, and autocomplete.

### Throttle

Throttle allows a function to run at most once in a fixed time interval.

```js
function throttle(fn, delay) {
  let lastRun = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastRun >= delay) {
      lastRun = now;
      fn(...args);
    }
  };
}
```

Use throttle for scroll events, mouse movement, and resize tracking.

### Memoization

Memoization stores expensive function results and reuses them.

```js
function memoize(fn) {
  const cache = new Map();

  return function (value) {
    if (cache.has(value)) {
      return cache.get(value);
    }

    const result = fn(value);
    cache.set(value, result);
    return result;
  };
}
```

## 15. Common Coding Questions

### Two Sum

Problem: return two indexes whose values add up to the target.

Brute force:

```js
function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

Time complexity: `O(n^2)`

Space complexity: `O(1)`

Optimized:

```js
function twoSumOptimized(nums, target) {
  const indexesByValue = {};

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const needed = target - current;

    if (indexesByValue[needed] !== undefined) {
      return [indexesByValue[needed], i];
    }

    indexesByValue[current] = i;
  }

  return [];
}
```

Time complexity: `O(n)`

Space complexity: `O(n)`

### Reverse an array without `reverse`

```js
function reverseArray(arr) {
  const result = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }

  return result;
}

console.log(reverseArray([1, 2, 3, 4])); // [4, 3, 2, 1]
```

### Remove duplicates

Using `Set`:

```js
const unique = [...new Set([1, 2, 2, 3, 3])];
console.log(unique); // [1, 2, 3]
```

Without `Set`:

```js
function removeDuplicates(arr) {
  const result = [];

  for (const value of arr) {
    if (!result.includes(value)) {
      result.push(value);
    }
  }

  return result;
}
```

### Find duplicates

```js
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of arr) {
    if (seen.has(value)) {
      duplicates.add(value);
    } else {
      seen.add(value);
    }
  }

  return [...duplicates];
}

console.log(findDuplicates([1, 2, 2, 3, 4, 4])); // [2, 4]
```

### Frequency counter

```js
function countFrequency(arr) {
  const count = {};

  for (const value of arr) {
    count[value] = (count[value] || 0) + 1;
  }

  return count;
}

console.log(countFrequency(["a", "b", "a"])); // { a: 2, b: 1 }
```

### Anagram check

```js
function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const count = {};

  for (const char of str1) {
    count[char] = (count[char] || 0) + 1;
  }

  for (const char of str2) {
    if (!count[char]) {
      return false;
    }

    count[char]--;
  }

  return true;
}

console.log(isAnagram("listen", "silent")); // true
```

### Find missing numbers

```js
function findMissingNumbers(arr) {
  const missing = [];
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  for (let i = min; i <= max; i++) {
    if (!arr.includes(i)) {
      missing.push(i);
    }
  }

  return missing;
}

console.log(findMissingNumbers([1, 2, 4, 5, 7])); // [3, 6]
```

### Second largest number

```js
function findSecondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num !== largest) {
      secondLargest = num;
    }
  }

  return secondLargest;
}

console.log(findSecondLargest([12, 35, 1, 10, 34, 1])); // 34
```

### Flatten array

Built-in:

```js
const result = [1, [2, [3, 4]]].flat(Infinity);
console.log(result); // [1, 2, 3, 4]
```

Manual recursive approach:

```js
function flattenArray(arr) {
  return arr.reduce((result, value) => {
    return result.concat(Array.isArray(value) ? flattenArray(value) : value);
  }, []);
}
```

### Group by property

```js
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const groupKey = item[key];
    groups[groupKey] ??= [];
    groups[groupKey].push(item);
    return groups;
  }, {});
}

const users = [
  { name: "Asha", role: "admin" },
  { name: "Ravi", role: "user" },
  { name: "Meera", role: "admin" },
];

console.log(groupBy(users, "role"));
```

### Deep clone

Modern built-in way:

```js
const copy = structuredClone(original);
```

Interview note: `structuredClone` does not clone functions. For plain data, it is usually better than `JSON.parse(JSON.stringify(obj))`.

## 16. Output Questions

### Question 1

```js
console.log(a);
var a = 10;
```

Output:

```js
undefined
```

Reason: `var` is hoisted and initialized with `undefined`.

### Question 2

```js
console.log(a);
let a = 10;
```

Output:

```txt
ReferenceError
```

Reason: `let` is in the temporal dead zone.

### Question 3

```js
console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
```

Output:

```js
123
33
```

Reason: evaluation happens left to right.

### Question 4

```js
console.log([] == false);
console.log({} == false);
```

Output:

```js
true
false
```

Interview point: avoid loose equality in real code.

### Question 5

```js
const obj1 = { name: "Asha" };
const obj2 = obj1;

obj2.name = "Ravi";

console.log(obj1.name);
```

Output:

```js
Ravi
```

Reason: both variables point to the same object.

### Question 6

```js
console.log("start");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve().then(() => console.log("promise"));

console.log("end");
```

Output:

```js
start
end
promise
timeout
```

Reason: synchronous code runs first, then microtasks, then timer callbacks.

### Question 7

```js
function outer() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const fn = outer();
fn();
fn();
```

Output:

```js
1
2
```

Reason: the returned function remembers `count`.

### Question 8

```js
const user = {
  name: "Asha",
  sayName() {
    console.log(this.name);
  },
};

const fn = user.sayName;
fn();
```

Output:

```js
undefined
```

Reason: `fn()` is not called through the `user` object.

## 17. Final Interview Checklist

### Must-know definitions

- Closure
- Hoisting
- Temporal dead zone
- Event loop
- Promise
- Callback
- Currying
- Debounce
- Throttle
- Prototype
- Shallow copy
- Deep copy
- Type coercion

### Must-practice output questions

- `var`, `let`, and `const`
- Closure inside loops
- `this` inside object methods
- Arrow function `this`
- Promise vs `setTimeout`
- Object reference mutation
- Type coercion with `+`, `==`, and truthy values

### Must-practice coding questions

- Two Sum
- Reverse array/string
- Remove duplicates
- Find duplicates
- Frequency counter
- Anagram check
- Missing numbers
- Second largest number
- Flatten array
- Group by property
- Debounce
- Throttle
- Memoization
- Currying

### Last-minute interview tips

- First explain the simple approach.
- Then explain the optimized approach.
- Always mention time and space complexity for coding questions.
- For output questions, explain execution order step by step.
- For JavaScript theory, give one short definition and one example.
- If stuck, speak your thought process clearly.
