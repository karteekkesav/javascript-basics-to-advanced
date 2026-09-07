# Closures and `this`

## What It Means

A closure happens when a function remembers variables from the scope where it was created, even after that outer scope has finished running.

Simple definition for interviews:

```txt
A closure is a function bundled together with its lexical environment.
```

`this` is different. `this` is decided mostly by how a function is called, not where it is written.

## Why Interviewers Ask It

Closures appear in many real frontend situations:

- Event handlers
- Callbacks
- Timers
- Debounce and throttle
- Memoization
- Private state
- Function factories
- React hooks and stale closures
- Async code that remembers old values

Senior interviewers ask closures because they want to know whether you understand how JavaScript stores and reuses variables internally.

## Closure Mental Model

A closure does not copy the outer variable value. It keeps a reference to the variable.

```js
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count); // 1, then 2, then 3
  };
}

const counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3
```

Important point:

```txt
The outer function is finished, but its variable count is still alive because inner uses it.
```

## Independent Closure Instances

Every call to the outer function creates a new lexical environment.

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counterOne = createCounter();
const counterTwo = createCounter();

console.log(counterOne()); // 1
console.log(counterOne()); // 2
console.log(counterTwo()); // 1
console.log(counterTwo()); // 2
```

`counterOne` and `counterTwo` do not share the same `count`.

## Private Variables with Closures

Closures can create private state.

```js
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}

const account = createBankAccount(1000);

console.log(account.deposit(500)); // 1500
console.log(account.withdraw(200)); // 1300
console.log(account.getBalance()); // 1300
console.log(account.balance); // undefined
```

This example shows closure and private data.

When this line runs:

```js
const account = createBankAccount(1000);
```

a new local variable is created inside `createBankAccount`:

```js
let balance = 1000;
```

Then `createBankAccount` returns an object with three methods:

```js
deposit
withdraw
getBalance
```

These methods can still access `balance` even after `createBankAccount` has finished running.

That is called a closure.

When this runs:

```js
account.deposit(500);
```

the `deposit` method does this:

```js
balance += 500;
```

So the balance changes:

```txt
1000 -> 1500
```

When this runs:

```js
account.withdraw(200);
```

the `withdraw` method does this:

```js
balance -= 200;
```

So the balance changes:

```txt
1500 -> 1300
```

When this runs:

```js
account.getBalance();
```

it returns the current value of `balance`:

```js
1300
```

This line is important:

```js
console.log(account.balance); // undefined
```

`balance` is not a property of the returned object.

It is a local variable inside `createBankAccount`.

The returned object only has these properties:

```js
deposit
withdraw
getBalance
```

So `balance` cannot be accessed directly from outside.

In simple words, `balance` is private, and the methods remember it using closure.

## Function Factory

A function factory creates customized functions.

```js
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

`createMultiplier` is a function factory.

A function factory is a function that creates and returns another function.

Here, `createMultiplier` receives one value:

```js
multiplier
```

Then it returns a new function:

```js
function (number) {
  return number * multiplier;
}
```

The returned function remembers the `multiplier` value.

This is possible because of closure.

When this runs:

```js
const double = createMultiplier(2);
```

JavaScript creates a new function where:

```js
multiplier = 2;
```

So `double` behaves like this:

```js
function (number) {
  return number * 2;
}
```

When this runs:

```js
double(5);
```

it calculates:

```txt
5 * 2 = 10
```

So the output is:

```js
10
```

When this runs:

```js
const triple = createMultiplier(3);
```

JavaScript creates another function where:

```js
multiplier = 3;
```

So `triple` behaves like this:

```js
function (number) {
  return number * 3;
}
```

When this runs:

```js
triple(5);
```

it calculates:

```txt
5 * 3 = 15
```

So the output is:

```js
15
```

Important point:

```js
double
```

remembers:

```js
multiplier = 2;
```

And:

```js
triple
```

remembers:

```js
multiplier = 3;
```

They do not share the same `multiplier`.

In simple words, `createMultiplier` creates customized multiplication functions.

## Function Currying

Currying means converting a function that takes multiple arguments into a chain of functions that each take one argument.

Normal function:

```js
function add(a, b, c) {
  return a + b + c;
}

console.log(add(1, 2, 3)); // 6
```

Curried function:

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

Simple interview definition:

```txt
Currying transforms a function with multiple arguments into nested functions that receive arguments one by one.
```

Currying works because of closures.

When this runs:

```js
curriedAdd(1)
```

the first function remembers:

```js
a = 1
```

Then this runs:

```js
curriedAdd(1)(2)
```

the second function remembers:

```js
b = 2
```

Finally:

```js
curriedAdd(1)(2)(3)
```

receives:

```js
c = 3
```

Then JavaScript calculates:

```txt
1 + 2 + 3 = 6
```

Main point:

```txt
Each inner function remembers the arguments from the previous function calls.
That memory is closure.
```

### Arrow Function Currying

You will often see currying written with arrow functions.

```js
const addThreeNumbers = (a) => (b) => (c) => a + b + c;

console.log(addThreeNumbers(10)(20)(30)); // 60
```

This is the shorter version of:

```js
function addThreeNumbers(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
```

Interview point: both versions work the same. The arrow function version is shorter, but the normal function version is easier to explain step by step.

### Partial Application with Currying

Currying is useful when you want to fix some arguments now and pass the remaining arguments later.

```js
const multiply = (a) => (b) => a * b;

const double = multiply(2);
const triple = multiply(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

Here:

```js
multiply(2)
```

returns a new function that remembers:

```js
a = 2
```

So:

```js
double(5)
```

means:

```txt
2 * 5 = 10
```

This is called partial application because we provide some arguments first and the rest later.

### Real Interview Example: Reusable Logger

Currying can create reusable specialized functions.

```js
const createLogger = (level) => (message) => {
  return `[${level}] ${message}`;
};

const infoLogger = createLogger("INFO");
const errorLogger = createLogger("ERROR");

console.log(infoLogger("User logged in")); // [INFO] User logged in
console.log(errorLogger("Payment failed")); // [ERROR] Payment failed
```

Here, `infoLogger` remembers `"INFO"` and `errorLogger` remembers `"ERROR"`.

Interview answer:

```txt
Currying helps create reusable functions by pre-filling some data and passing the remaining data later.
```

### Real Interview Example: Role-Based Permission Check

```js
const hasPermission = (requiredRole) => (user) => {
  return user.role === requiredRole;
};

const isAdmin = hasPermission("admin");

console.log(isAdmin({ name: "Asha", role: "admin" })); // true
console.log(isAdmin({ name: "Ravi", role: "user" })); // false
```

This is useful because `isAdmin` becomes a reusable function.

Instead of writing:

```js
user.role === "admin"
```

again and again, you can reuse:

```js
isAdmin(user)
```

### Common Interview Question: Infinite Currying

Sometimes interviewers ask this pattern:

```js
sum(1)(2)(3)(4)();
```

Expected output:

```js
10
```

Solution:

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
console.log(sum(5)(10)()); // 15
```

How it works:

```txt
sum(1)       -> stores 1
sum(1)(2)    -> stores 3
sum(1)(2)(3) -> stores 6
sum(1)(2)(3)(4) -> stores 10
final ()     -> returns 10
```

The empty call `()` is used as a stopping condition.

### Generic Curry Function

A harder interview question is to write a generic `curry()` helper.

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return function (...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
```

Important part:

```js
fn.length
```

gives the number of parameters the original function expects.

For this function:

```js
function add(a, b, c) {}
```

`add.length` is:

```js
3
```

So the generic curry function keeps collecting arguments until it has enough.

Interview answer:

```txt
A generic curry function keeps collecting arguments using closure.
When the collected argument count reaches the original function's parameter count, it executes the original function.
```

## `once` Function

This is a common closure interview problem.

```js
function once(fn) {
  let hasRun = false;
  let result;

  return function (...args) {
    if (!hasRun) {
      result = fn(...args);
      hasRun = true;
    }

    return result;
  };
}

const initialize = once(() => "App initialized");

console.log(initialize()); // App initialized
console.log(initialize()); // App initialized
```

The closure remembers `hasRun` and `result`.

The same example also works with a normal function.

```js
const initializeWithNormalFunction = once(function () {
  return "App initialized";
});

console.log(initializeWithNormalFunction()); // App initialized
console.log(initializeWithNormalFunction()); // App initialized
```

In this example, arrow function or normal function gives the same output because we are not using `this`.

Interview point:

- Arrow functions do not have their own `this`.
- Normal functions have their own `this`.
- But if the function only returns a value, both styles work the same with `once`.

### Why the Inner `console.log` Runs Only Once

```js
const initializeApp = once(() => {
  console.log("Connecting to server...");
  return "Connected";
});

console.log(initializeApp());
// Connecting to server...
// Connected

console.log(initializeApp());
// Connected
```

Final output:

```js
Connecting to server...
Connected
Connected
```

Here, this function is passed into `once`:

```js
() => {
  console.log("Connecting to server...");
  return "Connected";
}
```

That function does two things.

First, it prints:

```js
console.log("Connecting to server...");
```

Then it returns:

```js
"Connected"
```

`once(...)` returns a new function and stores it in `initializeApp`.

When this line runs:

```js
console.log(initializeApp());
```

the first call runs the original function.

That is why two lines appear:

```txt
Connecting to server...
Connected
```

The first line comes from the `console.log` inside the function.

The second line comes from the outside `console.log`, which prints the returned value.

Step by step:

1. First call: `hasRun` is `false`, so `fn(...args)` runs.
2. Because `fn(...args)` runs, `"Connecting to server..."` is printed.
3. The function returns `"Connected"`, and that value is stored in `result`.
4. `hasRun` becomes `true`.
5. Second call: `hasRun` is already `true`, so `fn(...args)` does not run.
6. Because `fn(...args)` does not run, `"Connecting to server..."` is not printed again.
7. The old saved `result` is returned.

Simple memory:

```txt
First call  -> run original function, save result, return result
Second call -> skip original function, return saved result
```

In simple words, `initializeApp` connects only the first time. After that, it just returns the already saved result.

## Closure Inside Loops

### Problem with `var`

```js
for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i); // 4, 4, 4
  }, 0);
}
```

Output:

```js
4
4
4
```

Reason: `var` is function-scoped. All callbacks share the same `i`. By the time callbacks run, the loop has finished and `i` is `4`.

### Fix with `let`

```js
for (let i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i); // 1, 2, 3
  }, 0);
}
```

Output:

```js
1
2
3
```

`let` creates a new binding for each loop iteration.

Think of it like this:

```js
1st loop -> new i = 1
2nd loop -> new i = 2
3rd loop -> new i = 3
```

Each `setTimeout` callback remembers its own `i`.

So when the callbacks run later:

```js
console.log(i); // 1
console.log(i); // 2
console.log(i); // 3
```

Interview point: `let` is block-scoped, and in a `for` loop JavaScript creates a fresh binding for each iteration.

### Old Fix with IIFE

```js
for (var i = 1; i <= 3; i++) {
  ((currentValue) => {
    setTimeout(() => {
      console.log(currentValue); // 1, 2, 3
    }, 0);
  })(i);
}
```

IIFE means Immediately Invoked Function Expression. It creates a new scope for each value.

The important part is this:

```js
((currentValue) => {
  // code
})(i);
```

This function is created and called immediately.

Step by step:

```js
1st loop -> i = 1 -> currentValue = 1
2nd loop -> i = 2 -> currentValue = 2
3rd loop -> i = 3 -> currentValue = 3
```

Each `setTimeout` callback remembers a separate `currentValue`.

Later, when the callbacks run:

```js
console.log(currentValue); // 1
console.log(currentValue); // 2
console.log(currentValue); // 3
```

Why this works:

```txt
var i is shared by all loop iterations.
IIFE creates a new function scope each time.
currentValue is different for every IIFE call.
Each callback closes over its own currentValue.
```

Modern interview point: today, prefer `let` for this problem. But knowing the IIFE solution is useful because older JavaScript code used this pattern before `let` existed.

### Common Closure Problem and Fix

The most common closure problem in interviews is the `var` loop problem.

```js
for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Expected output may look like:

```js
1
2
3
```

But actual output is:

```js
4
4
4
```

Why?

```txt
var is function-scoped.
All setTimeout callbacks share the same i variable.
By the time callbacks run, the loop is already finished.
At that time, i is 4.
```

The closure is not copying `i` for every callback. It is remembering the same shared `i` variable.

Best modern fix:

```js
for (let i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Output:

```js
1
2
3
```

Why this works:

```txt
let creates a new binding for every loop iteration.
Each callback closes over its own i.
```

Old fix using IIFE:

```js
for (var i = 1; i <= 3; i++) {
  (function (currentValue) {
    setTimeout(() => {
      console.log(currentValue);
    }, 1000);
  })(i);
}
```

Output:

```js
1
2
3
```

The IIFE creates a new function scope for each loop value.

Interview answer:

```txt
The common closure problem is that closures remember variables from their lexical scope. In loops with var, all callbacks share the same variable, so they print the final value. We solve it using let, because let creates a new binding per iteration, or using an IIFE.
```

## Closures with Async Callbacks

```js
function delayedMessage(message) {
  setTimeout(() => {
    console.log(message); // Learning closures
  }, 100);
}

delayedMessage("Learning closures");
```

The callback runs later, but it still remembers `message`.

Step by step:

```js
delayedMessage("Learning closures");
```

When this runs, the parameter gets the value:

```js
message = "Learning closures"
```

Inside the function, we create a `setTimeout` callback:

```js
() => {
  console.log(message);
}
```

This callback uses `message`, so it forms a closure over `message`.

Then `delayedMessage` finishes. But JavaScript does not delete `message`, because the `setTimeout` callback still needs it.

After 100 milliseconds, the callback runs:

```js
console.log(message); // Learning closures
```

Output:

```js
Learning closures
```

Main idea:

```txt
The outer function finishes first.
The callback runs later.
The callback still remembers the outer function's message variable.
That memory is closure.
```

Interview point: this same idea appears in event handlers, API callbacks, promises, and React effects. Async code often runs later but still remembers variables from where it was created.

## Closures in Debounce

Debounce uses closure to remember the timer.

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

const search = debounce((query) => {
  console.log(query); // javascript
}, 300);

search("java");
search("javascript");
```

Only the final call runs after the delay. The inner function remembers `timer`.

## Closures in Memoization

Memoization uses closure to remember cached values.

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

const square = memoize((number) => number * number);

console.log(square(5)); // 25
console.log(square(5)); // 25
```

The second call returns the cached value.

## Closures and Memory Leaks

Closures can keep variables alive longer than expected.

```js
function createHeavyHandler() {
  const largeData = new Array(100000).fill("data");

  return function handleClick() {
    console.log(largeData.length); // 100000
  };
}

const handler = createHeavyHandler();
handler(); // 100000
```

`largeData` stays in memory because `handler` still references it.

Interview point: closures are not bad. The risk appears when long-lived closures keep large unused data alive.

### Garbage Collection with Closures

Garbage collection can come into closure discussions because closures can keep variables alive longer than expected.

Normally, after a function finishes, its local variables can be removed from memory.

But if an inner function still uses those variables, JavaScript keeps them alive.

Example:

```js
function createHandler() {
  const largeData = new Array(100000).fill("data");

  return function handleClick() {
    console.log(largeData.length);
  };
}

const handler = createHandler();
```

Normally, after this function finishes:

```js
createHandler();
```

we may expect `largeData` to be removed.

But this returned function still uses `largeData`:

```js
return function handleClick() {
  console.log(largeData.length);
};
```

So JavaScript cannot garbage collect `largeData`.

Why?

```txt
largeData is still reachable through the closure.
```

As long as this exists:

```js
const handler = createHandler();
```

the returned function exists, and it remembers `largeData`.

So `largeData` stays in memory.

If we remove the reference:

```js
let handler = createHandler();

handler(); // 100000

handler = null;
```

Now the returned function is no longer reachable.

So the closure can be garbage collected, and `largeData` can also be removed from memory.

### Real-World Memory Leak Example

Event listeners can accidentally keep closures alive.

```js
function attachListener(button) {
  const largeData = new Array(100000).fill("data");

  function handleClick() {
    console.log(largeData.length);
  }

  button.addEventListener("click", handleClick);
}
```

Here, the event listener keeps `handleClick` alive.

`handleClick` remembers `largeData`.

So `largeData` also stays alive.

To resolve this, remove the event listener when it is no longer needed.

```js
function attachListener(button) {
  const largeData = new Array(100000).fill("data");

  function handleClick() {
    console.log(largeData.length);
  }

  button.addEventListener("click", handleClick);

  return function cleanup() {
    button.removeEventListener("click", handleClick);
  };
}

const cleanup = attachListener(button);

cleanup();
```

After cleanup, the event listener no longer keeps the closure alive.

Also avoid capturing large unused data inside long-lived callbacks.

Interview answer:

```txt
Yes, closures are related to garbage collection because a closure keeps its lexical environment alive. If a closed-over variable is still reachable through a function, it will not be garbage collected. This is useful for private state, but it can cause memory leaks if long-lived closures keep large unused data.
```

## Stale Closure

A stale closure happens when a function remembers an old value while newer values exist somewhere else.

```js
function createLogger(value) {
  return function logValue() {
    console.log(value);
  };
}

let currentValue = "old";
const logOldValue = createLogger(currentValue);

currentValue = "new";

logOldValue(); // old
console.log(currentValue); // new
```

The logger remembers the value passed at creation time.

Frontend interview point: stale closures often appear in React when effects, callbacks, or timers capture old state.

How to resolve stale closure:

Pass the latest value when calling the function, or recreate the closure with the new value.

```js
const logStatus = (value) => {
  console.log(value);
};

let status = "pending";
status = "completed";

logStatus(status); // completed
```

Simple idea:

```txt
Do not depend on an old closed-over value if the latest value is needed.
Pass the latest value or create a fresh closure.
```

## Lexical Scope

Lexical scope means a function can access variables from the place where it was created.

```js
const language = "JavaScript";

function printLanguage() {
  console.log(language); // JavaScript
}

printLanguage(); // JavaScript
```

The function uses the `language` variable from its outer lexical scope.

## `this` in Object Methods

`this` depends on how a function is called, not only where it is written.

```js
const user = {
  name: "Karteek",
  sayName() {
    console.log(this.name); // Karteek
  },
};

user.sayName(); // Karteek
```

Here, `this` is the object before the dot.

```js
user.sayName();
```

In this call, `user` is before the dot, so inside `sayName()`:

```js
this === user;
```

That means:

```js
this.name;
```

is the same as:

```js
user.name;
```

### `this` in a Normal Standalone Function

In a normal standalone function, `this` does not point to your custom object.

```js
function showName() {
  console.log(this?.name);
}

showName(); // undefined
```

There is no object before the function call:

```js
showName();
```

So `this` is not `user`.

### Same Function, Different `this`

The same function can have different `this` values depending on which object calls it.

```js
function showName() {
  console.log(this.name);
}

const userOne = { name: "Asha", showName };
const userTwo = { name: "Ravi", showName };

userOne.showName(); // Asha
userTwo.showName(); // Ravi
```

Same function, different output, because it is called by different objects.

## Arrow Functions and `this`

Arrow functions do not create their own `this`.

```js
const user = {
  name: "Karteek",
  sayName: () => {
    console.log(this.name); // undefined in many environments
  },
};

user.sayName(); // undefined
```

Do not use an arrow function as an object method when you need `this`.

Use normal method syntax instead:

```js
const user = {
  name: "Meera",
  sayName() {
    console.log(this.name);
  },
};

user.sayName(); // Meera
```

Arrow functions are useful inside methods when you want to keep the outer `this`.

```js
const user = {
  name: "Meera",
  hobbies: ["reading", "coding"],

  showHobbies() {
    this.hobbies.forEach((hobby) => {
      console.log(this.name, hobby);
    });
  },
};

user.showHobbies();
```

Output:

```js
Meera reading
Meera coding
```

Here, `showHobbies()` is a normal method, so its `this` is `user`. The arrow function inside `forEach` uses the same outer `this`.

Quick interview answer:

```txt
In normal functions, this depends on how the function is called.
When called as object.method(), this refers to the object.
Arrow functions do not have their own this; they use this from the outer scope.
```

## `call`, `apply`, and `bind`

```js
function introduce(city, role) {
  return `${this.name} from ${city} works as ${role}`;
}

const person = { name: "Asha" };

console.log(introduce.call(person, "Hyderabad", "Frontend Developer"));
// Asha from Hyderabad works as Frontend Developer

console.log(introduce.apply(person, ["Pune", "UI Engineer"]));
// Asha from Pune works as UI Engineer

const boundIntroduce = introduce.bind(person);
console.log(boundIntroduce("Bengaluru", "Senior Frontend Developer"));
// Asha from Bengaluru works as Senior Frontend Developer
```

- `call`: passes arguments one by one.
- `apply`: passes arguments as an array.
- `bind`: returns a new function with fixed `this`.

### When `call` and `apply` Are Useful

`call` and `apply` are useful when you want to run a function immediately with a specific `this` value.

Simple difference:

```txt
call  -> passes arguments one by one
apply -> passes arguments as an array
```

Syntax:

```js
fn.call(thisValue, arg1, arg2);
fn.apply(thisValue, [arg1, arg2]);
```

### Real-Time Scenario 1: Borrowing a Method

Sometimes two objects have similar data, but only one object has the method.

```js
const user = {
  name: "Asha",
  introduce(city, role) {
    console.log(`${this.name} from ${city} works as ${role}`);
  },
};

const employee = {
  name: "Ravi",
};
```

`employee` does not have `introduce`.

But we can borrow `user.introduce` using `call`.

```js
user.introduce.call(employee, "Hyderabad", "Frontend Developer");
// Ravi from Hyderabad works as Frontend Developer
```

Step by step:

```js
user.introduce.call(employee, "Hyderabad", "Frontend Developer");
```

means:

```txt
Run user.introduce immediately.
Inside introduce, this should be employee.
city = "Hyderabad"
role = "Frontend Developer"
```

So inside the function:

```js
this.name
```

becomes:

```js
employee.name
```

### Same Example with `apply`

Use `apply` when arguments are already in an array.

```js
const args = ["Pune", "UI Engineer"];

user.introduce.apply(employee, args);
// Ravi from Pune works as UI Engineer
```

Step by step:

```js
user.introduce.apply(employee, args);
```

means:

```txt
Run user.introduce immediately.
Inside introduce, this should be employee.
Pass args array as function arguments.
```

So:

```js
args = ["Pune", "UI Engineer"];
```

becomes:

```js
city = "Pune";
role = "UI Engineer";
```

### Real-Time Scenario 2: Reusing a Utility Function

You can reuse one function for different objects.

```js
function getProfile(label) {
  return `${label}: ${this.name} - ${this.role}`;
}

const admin = {
  name: "Meera",
  role: "Admin",
};

const customer = {
  name: "Kiran",
  role: "Customer",
};

console.log(getProfile.call(admin, "Profile"));
console.log(getProfile.call(customer, "Profile"));
```

Output:

```js
Profile: Meera - Admin
Profile: Kiran - Customer
```

Here, one function is reused for multiple objects.

### Real-Time Scenario 3: Event Handler with Custom Context

Sometimes you want to call a handler manually with a specific object as `this`.

```js
function handleClick(action) {
  console.log(`${this.label} button clicked for ${action}`);
}

const saveButton = {
  label: "Save",
};

handleClick.call(saveButton, "profile update");
// Save button clicked for profile update
```

### Real-Time Scenario 4: Array Methods on Array-Like Data

Older JavaScript examples use `call` to use array methods on array-like objects.

```js
function printArguments() {
  const args = Array.prototype.slice.call(arguments);

  console.log(args);
}

printArguments("React", "JavaScript", "CSS");
```

Output:

```js
["React", "JavaScript", "CSS"]
```

Step by step:

```js
Array.prototype.slice.call(arguments);
```

means:

```txt
Borrow slice method from arrays.
Run it with arguments as this.
Convert arguments into a real array.
```

Modern JavaScript usually uses rest parameters:

```js
function printArguments(...args) {
  console.log(args);
}
```

But interviewers may still ask the old pattern.

### Real-Time Scenario 5: Finding Max Number with `apply`

Before spread syntax, `apply` was commonly used with `Math.max`.

```js
const numbers = [10, 50, 20];

const max = Math.max.apply(null, numbers);

console.log(max); // 50
```

Why `apply`?

`Math.max` expects separate arguments:

```js
Math.max(10, 50, 20);
```

But we have an array:

```js
[10, 50, 20]
```

`apply` passes the array values as individual arguments:

```js
Math.max.apply(null, numbers);
```

Modern way:

```js
Math.max(...numbers);
```

### `call` vs `apply`

```js
function introduce(city, role) {
  console.log(`${this.name} from ${city} works as ${role}`);
}

const person = {
  name: "Asha",
};

introduce.call(person, "Hyderabad", "Developer");
introduce.apply(person, ["Hyderabad", "Developer"]);
```

Both output:

```js
Asha from Hyderabad works as Developer
```

Only argument passing is different:

```txt
call  -> arguments one by one
apply -> arguments as an array
```

### Arrow Function Warning

`call` and `apply` cannot change `this` in arrow functions.

```js
const user = {
  name: "Asha",
};

const showName = () => {
  console.log(this.name);
};

showName.call(user); // undefined
showName.apply(user); // undefined
```

Reason:

```txt
Arrow functions do not have their own this.
They capture this from the outer lexical scope.
```

Use normal functions when you need dynamic `this`.

Best interview answer:

```txt
call and apply are used to immediately invoke a function with a specific this value. call passes arguments individually, while apply passes arguments as an array. They are useful for method borrowing, reusing utility functions with different objects, calling handlers with a custom context, using array methods on array-like objects, and older patterns like Math.max.apply(null, numbers).
```

## Common Output Questions

### Question 1

```js
function outer() {
  let value = 10;

  return function inner() {
    value++;
    console.log(value);
  };
}

const fn = outer();
fn(); // 11
fn(); // 12
```

Output:

```js
11
12
```

The inner function keeps access to `value`.

### Question 2

```js
function createCounter() {
  let count = 0;

  return function () {
    return ++count;
  };
}

const c1 = createCounter();
const c2 = createCounter();

console.log(c1()); // 1
console.log(c1()); // 2
console.log(c2()); // 1
```

Output:

```js
1
2
1
```

Each call to `createCounter()` creates a separate closure.

### Question 3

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

All callbacks share the same `var i`.

### Question 4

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

`let` creates a new binding for each iteration.

### Question 5

```js
const user = {
  name: "Ravi",
  regular() {
    return this.name;
  },
  arrow: () => this.name,
};

console.log(user.regular()); // Ravi
console.log(user.arrow()); // undefined
```

Output:

```js
Ravi
undefined
```

The regular method receives `this` from the call. The arrow function takes `this` from the surrounding scope.

### Question 6

```js
let value = 1;

function printValue() {
  console.log(value);
}

value = 2;
printValue(); // 2
```

Output:

```js
2
```

The function reads the current value from the outer variable reference.

### Question 7

```js
function makeLogger(value) {
  return function () {
    console.log(value);
  };
}

let status = "pending";
const logStatus = makeLogger(status);

status = "completed";
logStatus(); // pending
```

Output:

```js
pending
```

The function remembers the parameter `value`, which received `"pending"` when `makeLogger` was called.

## Best Interview Answers

### What is a closure?

A closure is a function that remembers variables from its lexical scope, even after the outer function has finished executing.

### Are closed-over variables copied?

Usually, the closure keeps a reference to the variable, not a simple copy. That is why the value can keep changing across calls.

### Why are closures useful?

Closures are useful for private variables, callbacks, debounce, throttle, memoization, function factories, and maintaining state without global variables.

### How can closures cause memory leaks?

If a long-lived function keeps references to large objects that are no longer needed, those objects cannot be garbage collected.

### Where do closures appear in frontend apps?

They appear in event listeners, timers, API callbacks, React hooks, memoized functions, search debounce, and cached calculations.

### What is a stale closure?

A stale closure happens when a function captures an old value and continues using it even after the rest of the app has newer data.

## Senior-Level Explanation

A closure keeps its lexical environment alive. This means the JavaScript engine preserves variables that are still reachable from an inner function.

This is powerful because it gives JavaScript private state and function-level memory. It also requires care because closures can preserve stale values or keep large objects in memory.

`this` is separate from closure behavior. Closures are about lexical variables. `this` is about function invocation, except arrow functions, which capture `this` lexically.

## Coding Practice

1. Build a counter with private state.
2. Build two independent counters.
3. Create a private bank account with deposit and withdraw methods.
4. Create a `once` function.
5. Create a function factory such as `createMultiplier`.
6. Implement memoization using closure.
7. Implement debounce using closure.
8. Explain `var` vs `let` inside async loops.
9. Explain stale closures in a React-style scenario.
10. Explain how closures can keep memory alive.

## Practice: Print 1 to 10 Using an Array

There are many ways to create and print numbers from `1` to `10` using an array.

### 1. Direct Array

```js
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(nums);
```

Output:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

This is the simplest way.

Here, we manually write all numbers inside the array.

Use this when the values are fixed and small.

### 2. Using a `for` Loop

```js
const nums = [];

for (let i = 1; i <= 10; i++) {
  nums.push(i);
}

console.log(nums);
```

Output:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

Here, we first create an empty array:

```js
const nums = [];
```

Then the loop runs from `1` to `10`.

For each value of `i`, we add it into the array using:

```js
nums.push(i);
```

Step by step:

```txt
i = 1  -> push 1
i = 2  -> push 2
i = 3  -> push 3
...
i = 10 -> push 10
```

This is a beginner-friendly way because it clearly shows how values are added one by one.

### 3. Using `Array.from`

```js
const nums = Array.from({ length: 10 }, (_, i) => i + 1);

console.log(nums);
```

Output:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

`Array.from()` creates a new array.

This part creates an array with `10` positions:

```js
{ length: 10 }
```

The second argument is a mapping function:

```js
(_, i) => i + 1
```

Here, `i` is the index.

Array indexes start from `0`, so:

```txt
index 0 -> 0 + 1 = 1
index 1 -> 1 + 1 = 2
index 2 -> 2 + 1 = 3
...
index 9 -> 9 + 1 = 10
```

The `_` means we are ignoring the first value and only using the index.

This is a clean modern JavaScript way.

### 4. Using `fill()` and `map()`

```js
const nums = new Array(10).fill(0).map((_, i) => i + 1);

console.log(nums);
```

Output:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

This creates an array with `10` empty slots:

```js
new Array(10)
```

Then `fill(0)` fills every slot with `0`:

```js
[0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

Then `map()` changes each value using the index:

```js
(_, i) => i + 1
```

So the indexes become numbers from `1` to `10`.

Important point:

```txt
We use fill() because map() does not run properly on completely empty array slots.
```

### 5. Using Spread Operator and `keys()`

```js
const nums = [...Array(10).keys()].map((i) => i + 1);

console.log(nums);
```

Output:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

This part creates indexes from `0` to `9`:

```js
Array(10).keys()
```

The spread operator converts those indexes into an array:

```js
[...Array(10).keys()]
```

That gives:

```js
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
```

Then `map()` adds `1` to each index:

```js
.map((i) => i + 1)
```

So the final result becomes:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

### Print Each Number One by One

If you want to print each number on a separate line, use `forEach()`.

```js
const nums = Array.from({ length: 10 }, (_, i) => i + 1);

nums.forEach((num) => {
  console.log(num);
});
```

Output:

```js
1
2
3
4
5
6
7
8
9
10
```

Here, `forEach()` runs once for each number in the array.

For every number, this line prints it:

```js
console.log(num);
```

Important point:

```txt
forEach() can print values, but it does not return a new array.
```

It only performs an action for each item.

In this example, the action is:

```js
console.log(num);
```

Step by step:

```txt
num = 1  -> console.log(1)
num = 2  -> console.log(2)
num = 3  -> console.log(3)
...
num = 10 -> console.log(10)
```

That is why the values are printed.

But if you store the result of `forEach()`:

```js
const result = nums.forEach((num) => {
  console.log(num);
});

console.log(result);
```

Output:

```js
1
2
3
4
5
6
7
8
9
10
undefined
```

The numbers are printed because of `console.log(num)`.

The final `undefined` is printed because `forEach()` itself returns `undefined`.

Simple memory:

```txt
forEach -> performs an action, returns undefined
map     -> transforms items, returns a new array
```

### Simple Recommendation

For beginners, use the `for` loop first:

```js
const nums = [];

for (let i = 1; i <= 10; i++) {
  nums.push(i);
}

console.log(nums);
```

For modern short code, use `Array.from()`:

```js
const nums = Array.from({ length: 10 }, (_, i) => i + 1);

console.log(nums);
```

## Interview Summary

- Closures remember variables from outer lexical scope.
- Closures keep references to variables, not just copied values.
- Each outer function call creates a new closure environment.
- Closures are used for private state, callbacks, debounce, memoization, and function factories.
- `var` in loops can create confusing closure output.
- `let` creates a new loop binding for each iteration.
- Stale closures happen when a function remembers old data.
- Closures can keep memory alive longer than expected.
- `this` is not the same as closure.
- Arrow functions capture `this` from the surrounding scope.
