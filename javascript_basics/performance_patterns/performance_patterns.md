# JavaScript Performance Patterns

## What It Means

Performance patterns help code run efficiently and avoid unnecessary work. Common examples are debounce, throttle, memoization, lazy loading, cleanup, and avoiding memory leaks.

## Why Interviewers Ask It

Senior frontend developers are expected to build fast UIs, reduce wasted rendering, avoid blocking the main thread, and clean up resources.

## Debounce

Debounce waits until the user stops triggering an action.

```js
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}

const debouncedSearch = debounce((query) => {
  console.log("Searching for:", query);
}, 300);

debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");
debouncedSearch("java");

// Output after 300ms:
// Searching for: java
```

Explanation: every new call clears the previous timer. The function runs only when calls stop for `300ms`.

Use debounce when you want the final action after the user pauses.

Real-world use cases:

- Search input or autocomplete API calls.
- Form validation after the user stops typing.
- Saving draft text after typing pauses.
- Window resize calculations after resizing stops.

## Throttle

Throttle runs a function at most once per time window.

```js
function throttle(fn, delay) {
  let lastRun = 0;

  return function (...args) {
    const context = this;
    const now = Date.now();

    if (now - lastRun >= delay) {
      lastRun = now;
      fn.apply(context, args);
    }
  };
}

const throttledScroll = throttle((position) => {
  console.log("Scroll position:", position);
}, 1000);

throttledScroll(10);
throttledScroll(20);
throttledScroll(30);

// Output immediately:
// Scroll position: 10
```

Explanation: the first call runs immediately. Other calls are ignored until `1000ms` passes.

Use throttle when you want regular updates, but not too many updates.

Real-world use cases:

- Scroll position tracking.
- Infinite scroll checks.
- Mouse move tracking.
- Drag and resize events.
- Button click protection to avoid repeated submissions.

## Debounce vs Throttle

| Feature | Debounce | Throttle |
| --- | --- | --- |
| Meaning | Waits until activity stops | Runs at fixed time intervals |
| Best for | Final action | Regular controlled action |
| Example | Search after typing stops | Scroll tracking every 1 second |
| API calls | Reduces calls until user pauses | Limits calls during continuous activity |

Easy memory line:

```txt
Debounce = wait until user stops.
Throttle = run at a controlled speed.
```

## Memoization

Memoization caches expensive function results.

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

## Avoiding Memory Leaks

Common leak sources:

- Event listeners not removed.
- Timers not cleared.
- Long-lived closures keeping large data.
- Subscriptions not unsubscribed.
- Detached DOM nodes still referenced.

## Large Lists

For very large lists, avoid rendering everything at once. Use pagination, infinite scroll, or virtualization.

## Common Output Questions

### Question 1

What happens if a resize event calls an expensive function 100 times in one second?

Answer: the browser may feel slow because too much work runs on the main thread. Use debounce or throttle depending on the desired behavior.

### Question 2

When should you debounce search?

Answer: when the search should run after the user pauses typing, not on every keystroke.

### Question 3

When should you throttle scroll?

Answer: when you need regular updates during scrolling but not for every scroll event.

## Senior-Level Explanation

Performance is about reducing unnecessary work and scheduling necessary work at the right time. In frontend systems, expensive operations include layout recalculation, large DOM updates, repeated API calls, deep cloning, and unnecessary renders.

Senior developers measure first, then optimize the hot path. They also clean up effects and listeners because performance problems often become memory problems.

## Coding Practice

1. Implement debounce.
2. Implement throttle.
3. Implement memoization.
4. Build search with debounce.
5. Explain how to prevent event-listener leaks.

## Interview Summary

- Debounce waits for activity to stop.
- Throttle limits how often work runs.
- Memoization caches expensive results.
- Clean up timers, listeners, and subscriptions.
- Avoid unnecessary deep clones.
- Use pagination or virtualization for large lists.
