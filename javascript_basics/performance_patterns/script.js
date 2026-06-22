/* JavaScript performance patterns */

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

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

const debouncedSearch = debounce((query) => {
  console.log("Searching for:", query);
}, 100);

debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");

const throttledScroll = throttle((position) => {
  console.log("Scroll position:", position);
}, 100);

throttledScroll(10);
throttledScroll(20);

const square = memoize((number) => {
  console.log("calculating");
  return number * number;
});

console.log(square(5)); // calculating, 25
console.log(square(5)); // from cache, 25

const timerId = setTimeout(() => {
  console.log("Timer completed");
}, 200);

clearTimeout(timerId); // cleanup example

