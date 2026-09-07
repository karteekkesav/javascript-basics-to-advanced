# Prototypes and Classes

## What It Means

Every normal JavaScript object has an internal link to another object called its prototype. If JavaScript cannot find a property on the object, it checks the prototype chain.

Classes are cleaner syntax over JavaScript's prototype-based inheritance.

## Why Interviewers Ask It

Senior frontend developers often debug inherited methods, class components, utility objects, polyfills, and library code. Prototypes explain how methods such as `map`, `filter`, and `toString` are found.

## Prototype Chain

```js
const animal = {
  eats: true,
};

const dog = Object.create(animal);
dog.name = "Bruno";

console.log(dog.name); // Bruno
console.log(dog.eats); // true
```

`name` is on `dog`. `eats` is found on `animal`.

## Constructor Function

```js
function User(name) {
  this.name = name;
}

User.prototype.sayName = function () {
  return this.name;
};

const user = new User("Karteek");
console.log(user.sayName()); // Karteek
```

Methods placed on the prototype are shared by all instances.

## Real-Time Use of Prototypes

In real projects, prototypes are mainly used for sharing methods between objects instead of copying the same method again and again.

Simple meaning:

```txt
Prototype is JavaScript's inheritance mechanism.
Objects can reuse properties and methods from another object through the prototype chain.
```

### Reusing Methods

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

Here, `sayHello` is stored only once on `User.prototype`.

Both `user1` and `user2` reuse the same method.

This saves memory.

### Classes Use Prototypes Internally

Modern JavaScript usually uses `class`, but behind the scenes it still uses prototypes.

```js
class User {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    return `Hello, ${this.name}`;
  }
}

const user = new User("Asha");

console.log(user.sayHello()); // Hello, Asha
```

The method `sayHello()` is placed on:

```js
User.prototype
```

So even when you write `class`, prototypes are still working internally.

### Sharing Behavior in Models

Example in a frontend app:

```js
class CartItem {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  getTotal() {
    return this.price * this.quantity;
  }
}

const item1 = new CartItem("Phone", 25000, 1);
const item2 = new CartItem("Case", 500, 2);

console.log(item1.getTotal()); // 25000
console.log(item2.getTotal()); // 1000
```

Both objects share `getTotal()` through the prototype.

### Built-In Methods Come from Prototypes

Arrays, strings, objects, and functions already use prototypes.

```js
const names = ["Asha", "Ravi"];

console.log(names.map((name) => name.toUpperCase()));
```

`map()` comes from:

```js
Array.prototype
```

String methods like `toUpperCase()` come from:

```js
String.prototype
```

Object methods come from:

```js
Object.prototype
```

Best interview answer:

```txt
Prototypes are used to share methods and properties between objects through the prototype chain. In real projects, they are used behind classes, built-in methods like Array.prototype.map, polyfills, libraries, and memory-efficient object models.
```

## Classes

```js
class Employee {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  describe() {
    return `${this.name} is a ${this.role}`;
  }
}
```

Class methods are stored on the prototype.

## Inheritance

```js
class FrontendDeveloper extends Employee {
  constructor(name, framework) {
    super(name, "Frontend Developer");
    this.framework = framework;
  }
}
```

`extends` links the child prototype to the parent prototype. `super()` calls the parent constructor.

## Polyfills

A polyfill is code that adds support for a JavaScript feature in environments where that feature does not exist.

Simple definition:

```txt
A polyfill is a fallback implementation for a modern JavaScript feature so older browsers can use it.
```

Example: modern JavaScript has `Array.prototype.includes()`.

```js
const numbers = [10, 20, 30];

console.log(numbers.includes(20)); // true
console.log(numbers.includes(50)); // false
```

But imagine an older browser does not support `includes()`.

Then this would fail:

```js
numbers.includes(20);
```

So we can write a polyfill:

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

Now this works even if the browser did not originally support `includes()`:

```js
const numbers = [10, 20, 30];

console.log(numbers.includes(20)); // true
console.log(numbers.includes(50)); // false
```

Important line:

```js
if (!Array.prototype.includes)
```

This means:

```txt
Only add our custom includes method if the browser does not already have it.
```

Why use `Array.prototype`?

Because all arrays inherit methods from `Array.prototype`.

So after adding:

```js
Array.prototype.includes = function () {};
```

all arrays can use:

```js
numbers.includes()
```

Common polyfill examples:

- `Array.prototype.includes`
- `Array.prototype.map`
- `Array.prototype.filter`
- `Promise`
- `fetch`
- `Object.assign`
- `String.prototype.startsWith`

Interview caution:

```txt
In real projects, we usually do not manually write many polyfills. We use tools like Babel, core-js, or polyfill libraries.
```

Best interview answer:

```txt
A polyfill is code that provides a missing modern JavaScript feature in older environments. It checks whether the feature exists, and if not, adds a fallback implementation, often on the prototype.
```

## How React Projects Handle Polyfills

React itself does not directly solve polyfills.

React apps usually handle polyfills through build tools.

### Babel Transpiles Syntax

Babel converts modern JavaScript syntax into older syntax.

Modern code:

```js
const greet = (name) => `Hello ${name}`;
```

Babel can convert it to older JavaScript:

```js
var greet = function (name) {
  return "Hello " + name;
};
```

Important point:

```txt
Babel mainly converts syntax.
It does not automatically add every missing browser API.
```

Examples of browser APIs or features that may need polyfills:

- `Promise`
- `fetch`
- `Array.prototype.includes`
- `Object.assign`

### Polyfill Libraries

React projects often use polyfill libraries such as:

- `core-js`
- `regenerator-runtime`

Example:

```js
import "core-js/stable";
import "regenerator-runtime/runtime";
```

These imports add missing features for older browsers.

### Browserslist

React projects often use `browserslist` in `package.json`.

Example:

```json
{
  "browserslist": [
    ">0.2%",
    "not dead",
    "not op_mini all"
  ]
}
```

This tells build tools:

```txt
Which browsers should this app support?
```

Based on this, tools decide what JavaScript needs to be transformed or polyfilled.

### Build Tools

Depending on the project:

```txt
Create React App -> used Babel + browserslist
Vite React       -> uses a modern build pipeline
Next.js          -> handles many transforms internally
Webpack setup    -> can be configured manually
```

In most modern React apps, developers configure browser support and let tooling handle most of the transformation work.

What developers usually do:

```txt
1. Set browser support using browserslist.
2. Use Babel or a build tool for syntax conversion.
3. Add polyfills only when a required browser lacks support.
4. Prefer trusted polyfill packages instead of writing custom ones.
```

Interview answer:

```txt
React itself does not solve polyfills directly. React apps usually rely on build tools like Babel, Vite, Webpack, or Next.js, along with browserslist and polyfill libraries like core-js. Babel transpiles modern syntax, while polyfills provide missing browser APIs such as Promise, fetch, Object.assign, or Array.prototype.includes.
```

## Common Output Questions

### Question 1

```js
const arr = [];
console.log(arr.__proto__ === Array.prototype);
console.log(Array.prototype.__proto__ === Object.prototype);
```

Output:

```js
true
true
```

Arrays inherit from `Array.prototype`, which inherits from `Object.prototype`.

### Question 2

```js
function Person(name) {
  this.name = name;
}

const p1 = new Person("Asha");
const p2 = new Person("Ravi");

console.log(p1.sayHi === p2.sayHi);
```

If `sayHi` is created inside the constructor, the output is `false`. If it is created on `Person.prototype`, the output is `true`.

## Senior-Level Explanation

Prototype inheritance is delegation. Objects do not copy all inherited methods. They delegate property lookup to another object. This saves memory and allows shared behavior.

Classes do not create a separate inheritance system. They make prototype-based code easier to read.

## Coding Practice

1. Create an object with `Object.create`.
2. Write a constructor function and add methods to its prototype.
3. Convert the constructor to a class.
4. Use `extends` and `super`.
5. Explain why prototype methods are memory-efficient.

## Interview Summary

- Objects inherit through prototypes.
- Property lookup moves up the prototype chain.
- Constructor functions use `prototype` for shared methods.
- Classes are syntax over prototypes.
- `extends` and `super` support inheritance.
- Prefer composition in many real apps, but understand inheritance for interviews.
