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

