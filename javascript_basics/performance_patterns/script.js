/* JavaScript performance patterns */

/* 1. Debouncing in JavaScript
   Debounce runs the function only after events stop for the given delay. */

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
// Output after 300ms: Searching for: java
// Explanation: Earlier calls are cancelled. Only the final value runs after typing stops.

/* 2. Throttling in JavaScript
   Throttle runs the function at most once within the given delay. */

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
// Output immediately: Scroll position: 10
// Explanation: The first call runs, then the next calls are ignored until 1000ms passes.

/* 3. Memoization in JavaScript */

function memoize(fn) {
  const cache = new Map();

  return function (value) {
    if (cache.has(value)) {
      console.log("from cache");
      return cache.get(value);
    }

    const result = fn(value);
    cache.set(value, result);
    return result;
  };
}

const square = memoize((number) => {
  console.log("calculating");
  return number * number;
});

console.log(square(5)); // calculating, 25
console.log(square(5)); // from cache, 25

/* 4. Timer cleanup */

const timerId = setTimeout(() => {
  console.log("Timer completed");
}, 200);

clearTimeout(timerId); // cleanup example
