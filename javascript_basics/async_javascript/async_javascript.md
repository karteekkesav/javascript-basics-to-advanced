# Asynchronous JavaScript

## What It Means

Asynchronous JavaScript lets long-running work happen without blocking the main thread. Common async work includes API calls, timers, file reads, and user events.

## Why Interviewers Ask 

Frontend apps depend heavily on API calls, loading states, retries, cancellation, and rendering after data arrives. Senior developers must understand the event loop and error handling.

## How JavaScript Executes Code

JavaScript runs code in two big phases:

```txt
1. Creation phase
2. Execution phase
```

It also uses a call stack to track which function is currently running.

### Global Execution Context

When a JavaScript file runs, JavaScript first creates a global execution context.

Think of it like this:

```txt
Global Execution Context
├── Memory / Creation Phase
└── Code / Execution Phase
```

Example:

```js
var name = "Karteek";

function greet() {
  console.log("Hello");
}

greet();
```

### Creation Phase

Before running code line by line, JavaScript scans the code.

It stores variables and functions in memory.

For `var`:

```js
var name = "Karteek";
```

JavaScript stores:

```txt
name = undefined
```

For function declarations:

```js
function greet() {}
```

JavaScript stores the full function.

Visual:

```txt
Creation Phase

Memory
├── name: undefined
└── greet: function greet() {...}
```

This is why function declarations can be called before they are written.

### Execution Phase

Now JavaScript runs code line by line.

This line:

```js
var name = "Karteek";
```

updates memory:

```txt
name: "Karteek"
```

Then:

```js
greet();
```

calls the function.

### Call Stack

The call stack tracks function calls.

At the start:

```txt
Call Stack
┌────────────────────────┐
│ Global Execution       │
└────────────────────────┘
```

When `greet()` is called:

```txt
Call Stack
┌────────────────────────┐
│ greet()                │
├────────────────────────┤
│ Global Execution       │
└────────────────────────┘
```

When `greet()` finishes, it is removed:

```txt
Call Stack
┌────────────────────────┐
│ Global Execution       │
└────────────────────────┘
```

When the full file finishes:

```txt
Call Stack
(empty)
```

### Function Call Example

```js
function add(a, b) {
  return a + b;
}

function calculate() {
  const result = add(2, 3);
  console.log(result);
}

calculate();
```

Step by step:

```txt
1. Start global code

Call Stack
┌────────────────────┐
│ Global             │
└────────────────────┘
```

```txt
2. calculate() is called

Call Stack
┌────────────────────┐
│ calculate()        │
├────────────────────┤
│ Global             │
└────────────────────┘
```

```txt
3. add(2, 3) is called inside calculate()

Call Stack
┌────────────────────┐
│ add()              │
├────────────────────┤
│ calculate()        │
├────────────────────┤
│ Global             │
└────────────────────┘
```

```txt
4. add() returns 5 and is removed

Call Stack
┌────────────────────┐
│ calculate()        │
├────────────────────┤
│ Global             │
└────────────────────┘
```

```txt
5. calculate() prints 5 and finishes

Call Stack
┌────────────────────┐
│ Global             │
└────────────────────┘
```

### Async Execution Example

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

Why?

JavaScript first runs synchronous code.

```txt
Call Stack
┌──────────────┐
│ console A    │
├──────────────┤
│ Global       │
└──────────────┘
```

Then `setTimeout` is sent to Web APIs:

```txt
Web APIs
┌────────────────────┐
│ setTimeout callback│
└────────────────────┘
```

JavaScript continues running:

```js
console.log("C");
```

After global code finishes, the timer callback waits in the callback queue:

```txt
Callback Queue
┌────────────────────┐
│ console.log("B")   │
└────────────────────┘
```

The event loop checks:

```txt
Is the call stack empty?
Yes -> move callback to call stack
```

Then `"B"` prints.

### JavaScript Runtime Visual

```txt
JavaScript Runtime

┌───────────────┐
│ Call Stack    │
└───────────────┘
        ▲
        │ Event Loop
        │
┌───────────────┐
│ Callback Queue│
└───────────────┘

┌───────────────┐
│ Web APIs      │
│ setTimeout    │
│ DOM events    │
│ fetch         │
└───────────────┘
```

### Promise and Microtask Example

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

Why?

```txt
1. Synchronous code runs first: A, D
2. Promise callback goes to the microtask queue
3. setTimeout callback goes to the callback queue
4. Microtask queue runs before callback queue
```

Visual:

```txt
Microtask Queue
┌────────────────────┐
│ console.log("C")   │
└────────────────────┘

Callback Queue
┌────────────────────┐
│ console.log("B")   │
└────────────────────┘
```

So `C` runs before `B`.

Interview answer:

```txt
JavaScript creates a global execution context, runs a creation phase to allocate memory for variables and functions, then runs an execution phase line by line. Function calls are pushed onto the call stack and popped when finished. Async tasks go to Web APIs, then callbacks wait in queues. The event loop moves callbacks to the call stack when it is empty. Promise microtasks run before setTimeout callbacks.
```

## Event Loop Basics

JavaScript executes synchronous code first on the call stack. Async work is handled by the runtime, and callbacks are scheduled back into JavaScript through queues.

Important queues:

- Microtask queue: `Promise.then`, `catch`, `finally`, `queueMicrotask`, code after `await`.
- Macrotask queue: `setTimeout`, `setInterval`, DOM events, network callbacks.

Order:

1. Run synchronous code.
2. Clear the microtask queue.
3. Run one macrotask.
4. Clear microtasks again.
5. Continue the cycle.

```js
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:

```js
A;
D;
C;
B;
```

Synchronous code runs first. Promise callbacks go to the microtask queue. Timers go to the macrotask queue. Microtasks run before macrotasks.

Important interview rules:

- `setTimeout(fn, 0)` means minimum delay, not immediate execution.
- Calling an `async` function starts running it immediately until the first `await`.
- Code after `await` continues later as a microtask.
- New microtasks are added to the end of the microtask queue.
- After each macrotask, JavaScript clears all pending microtasks before running the next macrotask.

## Promises

Promises are objects used to handle asynchronous operations. A Promise represents a value that may be available now, later, or never.

Promise states:

- `pending`: initial state.
- `fulfilled`: operation completed successfully.
- `rejected`: operation failed.

Once a Promise is fulfilled or rejected, it is settled and cannot change again.

```js
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data loaded");
  } else {
    reject(new Error("Something went wrong"));
  }
});
```

`resolve` completes the Promise successfully. `reject` completes the Promise with an error.

```js
fetchUser()
  .then((user) => fetchOrders(user.id))
  .then((orders) => console.log(orders))
  .catch((error) => console.error(error));
```

Promises represent a future success or failure.

### `then`, `catch`, and `finally`

```js
fetchUser()
  .then((user) => {
    console.log(user);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("Cleanup");
  });
```

- `.then()` handles success.
- `.catch()` handles failure.
- `.finally()` runs after success or failure.

### Promise Chaining

```js
Promise.resolve()
  .then(() => {
    console.log("A");
    return "B";
  })
  .then((value) => {
    console.log(value);
  });
```

Output:

```js
A;
B;
```

The value returned from one `.then()` is passed to the next `.then()`.

### Error Handling in Promise Chains

```js
Promise.resolve()
  .then(() => {
    throw new Error("Failed");
  })
  .then(() => {
    console.log("Success");
  })
  .catch((error) => {
    console.log(error.message);
  });
```

Output:

```js
Failed;
```

If an error is thrown inside a `.then()`, the Promise chain becomes rejected and JavaScript jumps to the nearest `.catch()`. The `"Success"` log is skipped.

### Recovering from a Rejected Promise

```js
Promise.reject("Error")
  .catch((error) => {
    console.log(error);
    return "Recovered";
  })
  .then((value) => {
    console.log(value);
  });
```

Output:

```js
Error;
Recovered;
```

If `.catch()` returns a normal value, the chain becomes fulfilled again and the next `.then()` runs.

If `.catch()` throws another error, the chain remains rejected:

```js
Promise.reject("Error")
  .catch((error) => {
    console.log(error);
    throw new Error("Still failed");
  })
  .then(() => {
    console.log("Success");
  })
  .catch((error) => {
    console.log(error.message);
  });
```

Output:

```js
Error
Still failed
```

## `async/await`

```js
async function loadUser() {
  try {
    const user = await fetchUser();
    return user;
  } catch (error) {
    console.error(error);
  }
}
```

`async/await` makes Promise-based code read like synchronous code.

An `async` function always returns a Promise:

```js
async function test() {
  return 10;
}

test().then(console.log); // 10
```

Even though `10` is returned, it is wrapped in a resolved Promise.

`await` is normally valid only inside an `async` function:

```js
async function loadData() {
  const result = await Promise.allSettled([fetchUser(), fetchOrders()]);

  console.log(result);
}
```

This is invalid inside a normal function:

```js
function loadData() {
  const result = await Promise.allSettled([
    fetchUser(),
    fetchOrders(),
  ]);
}
```

It causes a syntax error because `loadData` is not marked `async`.

Exception: modern JavaScript supports top-level `await` in ES modules:

```js
const result = await Promise.allSettled([fetchUser(), fetchOrders()]);

console.log(result);
```

In the browser, the file must be loaded as a module:

```html
<script type="module" src="script.js"></script>
```

## Promise Combinators

- `Promise.all`: fails fast if one promise rejects.
- `Promise.allSettled`: waits for all results, success or failure.
- `Promise.race`: returns the first settled promise.
- `Promise.any`: returns the first fulfilled promise.

Use `Promise.all` when all requests are required:

```js
const [user, orders] = await Promise.all([fetchUser(), fetchOrders()]);
```

If one Promise rejects, the whole `Promise.all` rejects.

If both Promises are successful, `Promise.all` also succeeds.

Example:

```js
function fetchUser() {
  return Promise.resolve({ id: 1, name: "Asha" });
}

function fetchOrders() {
  return Promise.resolve(["Order 1", "Order 2"]);
}

async function getData() {
  const [user, orders] = await Promise.all([fetchUser(), fetchOrders()]);

  console.log(user); // { id: 1, name: "Asha" }
  console.log(orders); // ["Order 1", "Order 2"]
}

getData();
```

Important point:

```txt
Promise.all keeps the result order same as the promise order.
```

So even if `fetchOrders()` finishes first, the result order is still:

```js
[fetchUserResult, fetchOrdersResult]
```

If one Promise fails and another one succeeds, `Promise.all` does not give both results.

Example:

```js
async function getData() {
  try {
    const result = await Promise.all([
      Promise.resolve("User success"),
      Promise.reject("Orders failed"),
    ]);

    console.log(result);
  } catch (error) {
    console.log(error); // Orders failed
  }
}

getData();
```

You do not get:

```js
["User success", "Orders failed"]
```

Because `Promise.all` follows this rule:

```txt
If all promises succeed -> returns array of success values.
If any one promise fails -> rejects immediately with that error.
```

If you want both success and failure results, use `Promise.allSettled`.

Use `Promise.allSettled` when partial failure is acceptable:

```js
const result = await Promise.allSettled([fetchUser(), fetchOrders()]);
```

Example result:

```js
[
  { status: "fulfilled", value: user },
  { status: "rejected", reason: error },
];
```

`Promise.allSettled` is helpful when you want every result, even if some Promises fail.

Simple rule:

```txt
Use Promise.allSettled when partial success is acceptable.
```

Realtime scenarios:

1. Dashboard with multiple widgets

Example: user profile, orders, notifications, and recommendations.

If notifications fail, you can still show profile and orders.

```js
const results = await Promise.allSettled([
  fetchUser(),
  fetchOrders(),
  fetchNotifications(),
]);
```

2. Uploading multiple files

If 5 files are uploaded and 1 fails, you still want to know which 4 succeeded and which 1 failed.

```js
const results = await Promise.allSettled(files.map(uploadFile));
```

3. Calling multiple third-party APIs

Example: payment status, shipping status, and coupon service.

If the coupon service fails, the full page should not crash.

4. Sending bulk emails or messages

Some emails may send successfully, and some may fail.

```js
const results = await Promise.allSettled(users.map(sendEmail));
```

5. Loading optional data

Example:

```txt
Main product details are required.
Reviews, suggestions, and recently viewed products are optional.
```

If optional data fails, still render the main page.

Key difference:

```txt
Promise.all        -> one failure stops everything
Promise.allSettled -> waits for everything and gives success/failure status for each
```

Interview answer:

```txt
Promise.allSettled is useful when we need results from all promises and failure of one request should not stop the others, such as dashboards, bulk uploads, optional API calls, or batch processing.
```

Use `Promise.race` when the first settled result matters, whether success or failure:

```js
const result = await Promise.race([apiCall(), timeout()]);
```

This is useful for timeout logic.

`Promise.race` gives only one result: whichever Promise settles first.

Settled means:

```txt
fulfilled -> success
rejected  -> failure
```

So:

```txt
First success comes -> Promise.race succeeds with that value.
First failure comes -> Promise.race fails with that error.
```

Example:

```js
const successSlow = new Promise((resolve) => {
  setTimeout(() => resolve("success"), 3000);
});

const failureFast = new Promise((_, reject) => {
  setTimeout(() => reject("failed"), 1000);
});

async function checkRace() {
  try {
    const result = await Promise.race([successSlow, failureFast]);
    console.log(result);
  } catch (error) {
    console.log(error); // failed
  }
}

checkRace();
```

Here, failure comes first after 1 second, so `Promise.race` rejects with:

```js
"failed"
```

Even though `successSlow` succeeds later after 3 seconds, `Promise.race` already finished.

Simple rule:

```txt
Promise.race returns the first settled Promise only.
First success or first failure wins.
```

Use `Promise.any` when the first successful result matters:

```js
const result = await Promise.any([primaryApi(), backupApi()]);
```

`Promise.any` ignores rejected Promises unless all Promises reject.

Simple rule:

```txt
Promise.any = first success wins
```

Example:

```js
const result = await Promise.any([
  Promise.reject("API 1 failed"),
  Promise.resolve("API 2 success"),
  Promise.resolve("API 3 success"),
]);

console.log(result); // API 2 success
```

Even though the first Promise failed, `Promise.any` ignores it and waits for the first success.

If all Promises reject, then `Promise.any` rejects with an `AggregateError`.

```js
try {
  const result = await Promise.any([
    Promise.reject("API 1 failed"),
    Promise.reject("API 2 failed"),
  ]);

  console.log(result);
} catch (error) {
  console.log(error.name); // AggregateError
  console.log(error.errors); // ["API 1 failed", "API 2 failed"]
}
```

Realtime scenarios:

1. Primary API and backup API

Use this when you have multiple API endpoints and only need the first successful response.

```js
const productData = await Promise.any([
  fetch("/api/products-primary"),
  fetch("/api/products-backup"),
  fetch("/api/products-cache"),
]);
```

If the primary API fails but backup succeeds, the app still works.

2. CDN image or asset loading

Try loading an image, script, or style from multiple CDNs. Use whichever succeeds first.

```js
const asset = await Promise.any([
  loadFromCdnOne(),
  loadFromCdnTwo(),
  loadFromCdnThree(),
]);
```

3. Location provider fallback

Try browser GPS, IP-based location, and saved location. Use the first successful result.

```js
const location = await Promise.any([
  getBrowserLocation(),
  getIpLocation(),
  getSavedLocation(),
]);
```

4. Payment gateway fallback

Try multiple payment status providers. Use the first successful status response.

```js
const paymentStatus = await Promise.any([
  checkPrimaryPaymentProvider(),
  checkBackupPaymentProvider(),
]);
```

5. Search suggestions from multiple sources

Use the first successful suggestions result from cache, local DB, or remote API.

```js
const suggestions = await Promise.any([
  getCachedSuggestions(),
  getLocalSuggestions(),
  getRemoteSuggestions(),
]);
```

Difference between `Promise.race` and `Promise.any`:

```txt
Promise.race:
First settled wins.
First success or first failure.

Promise.any:
First success wins.
Failures are ignored unless all fail.
```

Example:

```js
const failureFast = new Promise((_, reject) => {
  setTimeout(() => reject("failed fast"), 1000);
});

const successSlow = new Promise((resolve) => {
  setTimeout(() => resolve("success slow"), 3000);
});
```

With `Promise.race`:

```js
await Promise.race([failureFast, successSlow]);
```

Result:

```txt
failed fast
```

With `Promise.any`:

```js
await Promise.any([failureFast, successSlow]);
```

Result:

```txt
success slow
```

Because `Promise.any` ignores the first failure and waits for success.

Interview answer:

```txt
Promise.any is useful when we have multiple fallback options and only need the first successful result, such as primary and backup APIs, CDN fallback, location fallback, payment provider fallback, or search suggestions. It ignores failures unless every Promise fails.
```

## Sequential vs Parallel

Sequential:

```js
const user = await fetchUser();
const orders = await fetchOrders(user.id);
```

Parallel:

```js
const [profile, settings] = await Promise.all([
  fetchProfile(),
  fetchSettings(),
]);
```

Use parallel calls when they do not depend on each other.

## Timeout and Cancellation

```js
const controller = new AbortController();

setTimeout(() => controller.abort(), 3000);

fetch("/api/users", {
  signal: controller.signal,
});
```

`AbortController` is useful for cancelling stale requests, route changes, and search requests.

## Common Output Questions

### Question 1

```js
console.log(1);

setTimeout(() => console.log(2), 0);

Promise.resolve().then(() => console.log(3));

console.log(4);
```

Output:

```js
1;
4;
3;
2;
```

### Question 2

```js
async function test() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}

test();
console.log("C");
```

Output:

```js
A;
C;
B;
```

Code after `await` continues in a microtask.

### Question 3: Promise vs Timer

```js
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```js
Start;
End;
Promise;
Timeout;
```

`Start` and `End` are synchronous. The Promise callback goes to the microtask queue. The timer callback goes to the macrotask queue. Microtasks run before macrotasks.

### Question 4: Nested Timer Inside Promise

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");

  setTimeout(() => {
    console.log("D");
  }, 0);
});

Promise.resolve().then(() => {
  console.log("E");
});

console.log("F");//A,F,C,E,B,D
```

Output:

```js
A;
F;
C;
E;
B;
D;
```

`A` and `F` are synchronous. `C` and `E` are microtasks. `B` is the first timer macrotask. `D` is scheduled only after the `C` microtask runs, so it is queued after `B`.

### Question 5: Async Function and Await

```js
async function test() {
  console.log("A");

  await Promise.resolve();

  console.log("B");
}

console.log("C");

test();

console.log("D");//C,A,D,B
```

Output:

```js
C;
A;
D;
B;
```

The async function starts immediately when `test()` is called. It prints `A`, pauses at `await`, then the outer synchronous code prints `D`. The code after `await` runs later as a microtask.

### Question 6: Await and Promise Order

```js
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

async function run() {
  console.log("3");

  await null;

  console.log("4");
}

run();

Promise.resolve().then(() => {
  console.log("5");
});

console.log("6")
```

Output:

```js
1
3
6
4
5
2
```

Step by step:

First, normal synchronous code runs from top to bottom.

This line runs first:

```js
console.log("1");
```

Output:

```js
1
```

Then this code runs:

```js
setTimeout(() => {
  console.log("2");
}, 0);
```

`setTimeout` is asynchronous.

Even with `0` delay, it does not run immediately.

It sends this callback to the macrotask queue:

```js
() => {
  console.log("2");
}
```

So `"2"` waits for later.

Next, this part only defines the function:

```js
async function run() {
  console.log("3");

  await null;

  console.log("4");
}
```

The function does not run until this line:

```js
run();
```

Now `run()` starts running.

Inside `run()`, this line runs immediately:

```js
console.log("3");
```

Output:

```js
3
```

Then it reaches:

```js
await null;
```

`await` pauses the rest of the async function.

So this line does not run immediately:

```js
console.log("4");
```

Instead, it is scheduled as a microtask for later.

JavaScript then continues after `run()`.

Next:

```js
Promise.resolve().then(() => {
  console.log("5");
});
```

This schedules another microtask:

```js
console.log("5");
```

Then this line runs:

```js
console.log("6");
```

Output:

```js
6
```

Now all synchronous code is finished.

So far, the output is:

```js
1
3
6
```

Next, JavaScript runs microtasks before macrotasks.

Microtasks waiting:

```txt
1. Continue async function after await -> print 4
2. Promise.then callback -> print 5
```

So the next output is:

```js
4
5
```

Finally, JavaScript runs the macrotask from `setTimeout`:

```js
console.log("2");
```

Output:

```js
2
```

Final output:

```js
1
3
6
4
5
2
```

Simple memory:

```txt
Synchronous code first
Microtasks next
Macrotasks last
```

Here:

```txt
1, 3, 6 -> synchronous
4, 5    -> microtasks
2       -> macrotask
```

### Question 7: Microtask Inside Timer

```js
console.log("A");

setTimeout(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });
}, 0);

setTimeout(() => {
  console.log("D");
}, 0);

console.log("E");//A,E,B,C,D
```

Output:

```js
A;
E;
B;
C;
D;
```

The first timer prints `B`, then schedules `C` as a microtask. Before the event loop runs the next timer, it clears the microtask queue, so `C` prints before `D`.

### Question 8: Nested Microtasks

```js
console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise 1");

  Promise.resolve().then(() => {
    console.log("Promise 2");
  });
});

Promise.resolve().then(() => {
  console.log("Promise 3");
});

console.log("End");//Start,End,Promise 1,Promise 3,Promise 2
```

Output:

```js
Start
End
Promise 1
Promise 3
Promise 2
```

Initially, `Promise 1` and `Promise 3` are queued as microtasks. When `Promise 1` runs, it creates `Promise 2`, but the new microtask goes to the end of the queue. `Promise 3` was already waiting, so it runs before `Promise 2`.

Short version:

```js
Promise.resolve().then(() => {
  console.log("A");

  Promise.resolve().then(() => {
    console.log("B");
  });
});

Promise.resolve().then(() => {
  console.log("C");
});
```

Output:

```js
A;
C;
B;
```

## Senior-Level Explanation

JavaScript has one main call stack for executing code. Async APIs are handled outside the stack by the runtime. When async work completes, callbacks wait in queues. The event loop moves work back to the stack when it is empty.

Senior interviewers expect you to discuss loading states, cancellation, stale responses, retries, parallel calls, and error boundaries.

## Coding Practice

1. Convert Promise chains to `async/await`.
2. Run two independent fake API calls in parallel.
3. Implement a timeout wrapper for a Promise.
4. Explain microtasks vs macrotasks.
5. Cancel a search request using `AbortController`.

## Interview Summary

- Async code prevents blocking the main thread.
- Promises handle future success or failure.
- `async/await` is syntax over Promises.
- Microtasks run before macrotasks.
- Use `Promise.all` for dependent success of multiple parallel calls.
- Use `Promise.allSettled` when partial failure is acceptable.
- Use `AbortController` to cancel stale requests.
