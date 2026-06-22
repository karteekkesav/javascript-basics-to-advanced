# Asynchronous JavaScript

## What It Means

Asynchronous JavaScript lets long-running work happen without blocking the main thread. Common async work includes API calls, timers, file reads, and user events.

## Why Interviewers Ask 

Frontend apps depend heavily on API calls, loading states, retries, cancellation, and rendering after data arrives. Senior developers must understand the event loop and error handling.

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

Use `Promise.race` when the first settled result matters, whether success or failure:

```js
const result = await Promise.race([apiCall(), timeout()]);
```

This is useful for timeout logic.

Use `Promise.any` when the first successful result matters:

```js
const result = await Promise.any([primaryApi(), backupApi()]);
```

`Promise.any` ignores rejected Promises unless all Promises reject.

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
