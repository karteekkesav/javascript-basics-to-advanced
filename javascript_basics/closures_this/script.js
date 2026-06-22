/* Closures and this examples */

/* 1. Basic closure */
function outer() {
  let count = 0;

  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
console.log(counter()); // 1 - inner remembers count from outer.
console.log(counter()); // 2 - the same count variable is reused.
console.log(counter()); // 3 - count is still alive after outer finished.

/* 2. Independent closure instances */
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counterOne = createCounter();
const counterTwo = createCounter();

console.log(counterOne()); // 1 - counterOne has its own count.
console.log(counterOne()); // 2 - counterOne count becomes 2.
console.log(counterTwo()); // 1 - counterTwo has a separate count.
console.log(counterTwo()); // 2 - counterTwo count becomes 2.

/* 3. Private variables with closures */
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
console.log(account.deposit(500)); // 1500 - balance increased by 500.
console.log(account.withdraw(200)); // 1300 - balance decreased by 200.
console.log(account.getBalance()); // 1300 - current private balance.
console.log(account.balance); // undefined - balance is private.

/* 4. Function factory */
function createMultiplier(multiplier) {
  return function multiply(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10 - double remembers multiplier 2.
console.log(triple(5)); // 15 - triple remembers multiplier 3.

/* 5. once function */
function once(fn) {
  let hasRun = false;
  let result;

  return function runOnce(...args) {
    if (!hasRun) {
      result = fn(...args);
      hasRun = true;
    }

    return result;
  };
}

const initialize = once(() => "App initialized");
console.log(initialize()); // App initialized - original function runs.
console.log(initialize()); // App initialized - cached result is returned.

const initializeWithNormalFunction = once(function () {
  return "App initialized";
});

console.log(initializeWithNormalFunction()); // App initialized - normal function also works.
console.log(initializeWithNormalFunction()); // App initialized - cached result is returned.

const initializeApp = once(() => {
  console.log("Connecting to server..."); // Prints only during the first initializeApp call.
  return "Connected";
});

console.log(initializeApp()); // Connected - also prints "Connecting to server..." before this line.
console.log(initializeApp()); // Connected - original function is skipped, so no connection log.

/* 6. Memoization with closure */
function memoize(fn) {
  const cache = new Map();

  return function memoized(value) {
    if (cache.has(value)) {
      return cache.get(value);
    }

    const result = fn(value);
    cache.set(value, result);
    return result;
  };
}

const square = memoize((number) => number * number);
console.log(square(5)); // 25 - calculated and stored in cache.
console.log(square(5)); // 25 - returned from cache.

/* 7. Stale closure */
function createLogger(value) {
  return function logValue() {
    return value;
  };
}

let currentValue = "old";
const logOldValue = createLogger(currentValue);

currentValue = "new";

console.log(logOldValue()); // old - logger remembers the old parameter value.
console.log(currentValue); // new - outer variable has a newer value.

/* 8. Closure reads current outer variable reference */
let score = 1;

function printScore() {
  return score;
}

score = 2;
console.log(printScore()); // 2 - function reads the current outer variable value.

/* 9. Lexical scope */
const language = "JavaScript";

function printLanguage() {
  return language;
}

console.log(printLanguage()); // JavaScript - function reads outer lexical variable.

/* 10. this in object methods */
const user = {
  name: "Karteek",
  regularMethod() {
    return this.name;
  },
  arrowMethod: () => this?.name,
};

console.log(user.regularMethod()); // Karteek - this refers to user.
console.log(user.arrowMethod()); // undefined - arrow function does not bind this to user.

function showName() {
  return this?.name;
}

console.log(showName()); // undefined - no custom object is calling the function.

const userOne = { name: "Asha", showName };
const userTwo = { name: "Ravi", showName };

console.log(userOne.showName()); // Asha - this refers to userOne.
console.log(userTwo.showName()); // Ravi - this refers to userTwo.

const hobbiesUser = {
  name: "Meera",
  hobbies: ["reading", "coding"],

  showHobbies() {
    this.hobbies.forEach((hobby) => {
      console.log(this.name, hobby);
    });
  },
};

hobbiesUser.showHobbies();

/* 11. call, apply, and bind */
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

/* 12. var loop closure problem */
for (var varIndex = 1; varIndex <= 3; varIndex++) {
  setTimeout(() => {
    console.log(`var loop value: ${varIndex}`); // 4, 4, 4 - shared var binding.
  }, 0);
}

/* 13. let loop closure fix */
for (let letIndex = 1; letIndex <= 3; letIndex++) {
  setTimeout(() => {
    console.log(`let loop value: ${letIndex}`); // 1, 2, 3 - new binding per iteration.
  }, 0);
}

/* 14. IIFE loop closure fix */
for (var iifeIndex = 1; iifeIndex <= 3; iifeIndex++) {
  ((currentIndex) => {
    setTimeout(() => {
      console.log(`IIFE loop value: ${currentIndex}`); // 1, 2, 3 - captured by IIFE.
    }, 0);
  })(iifeIndex);
}

/* 15. Debounce uses closure to remember timer */
function debounce(fn, delay) {
  let timer;

  return function debounced(...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

const debouncedSearch = debounce((query) => {
  console.log(`debounced search: ${query}`); // debounced search: javascript
}, 50);

debouncedSearch("java");
debouncedSearch("javascript");

/* 16. Async callback remembers outer value */
function delayedMessage(message) {
  setTimeout(() => {
    console.log(`delayed message: ${message}`); // delayed message: Learning closures - callback remembers message.
  }, 60);
}

delayedMessage("Learning closures");

/* 17. Function currying */
function curriedAdd(a) {
  return function addSecondNumber(b) {
    return function addThirdNumber(c) {
      return a + b + c;
    };
  };
}

console.log(curriedAdd(1)(2)(3)); // 6 - each function remembers the previous argument.

const addThreeNumbers = (a) => (b) => (c) => a + b + c;
console.log(addThreeNumbers(10)(20)(30)); // 60 - arrow function currying.

/* 18. Partial application with currying */
const multiply = (a) => (b) => a * b;

const curriedDouble = multiply(2);
const curriedTriple = multiply(3);

console.log(curriedDouble(5)); // 10 - remembers multiplier 2.
console.log(curriedTriple(5)); // 15 - remembers multiplier 3.

/* 19. Reusable logger with currying */
const createCurriedLogger = (level) => (message) => {
  return `[${level}] ${message}`;
};

const infoLogger = createCurriedLogger("INFO");
const errorLogger = createCurriedLogger("ERROR");

console.log(infoLogger("User logged in")); // [INFO] User logged in
console.log(errorLogger("Payment failed")); // [ERROR] Payment failed

/* 20. Permission check with currying */
const hasPermission = (requiredRole) => (user) => {
  return user.role === requiredRole;
};

const isAdmin = hasPermission("admin");

console.log(isAdmin({ name: "Asha", role: "admin" })); // true
console.log(isAdmin({ name: "Ravi", role: "user" })); // false

/* 21. Infinite currying */
function sum(a) {
  return function addNext(b) {
    if (b === undefined) {
      return a;
    }

    return sum(a + b);
  };
}

console.log(sum(1)(2)(3)(4)()); // 10 - empty call stops the chain.
console.log(sum(5)(10)()); // 15 - works with any chain length.

/* 22. Generic curry helper */
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return function collectMoreArgs(...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}

function add(a, b, c) {
  return a + b + c;
}

const genericCurriedAdd = curry(add);

console.log(genericCurriedAdd(1)(2)(3)); // 6
console.log(genericCurriedAdd(1, 2)(3)); // 6
console.log(genericCurriedAdd(1)(2, 3)); // 6
