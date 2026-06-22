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
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
```

Use debounce for search input, autocomplete, resize, and expensive validation.

## Throttle

Throttle runs a function at most once per time window.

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

Use throttle for scroll, mousemove, drag, and resize tracking.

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

