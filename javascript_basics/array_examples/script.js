/*
  JavaScript Array Examples
  Arrays store ordered lists of values. They are used for numbers, names,
  products, users, API data, search results, cart items, and interview problems.
*/

/* 1. Basic array */
const fruits = ["apple", "banana", "orange"];

console.log(fruits); // [ "apple", "banana", "orange" ]
console.log(fruits[0]); // apple - arrays use zero-based indexes.
console.log(fruits.length); // 3 - length gives the number of items.

/* 2. Adding and removing items */
const numbers = [10, 20, 30];

numbers.push(40);
console.log(numbers); // [ 10, 20, 30, 40 ] - push adds at the end.

numbers.pop();
console.log(numbers); // [ 10, 20, 30 ] - pop removes from the end.

numbers.unshift(5);
console.log(numbers); // [ 5, 10, 20, 30 ] - unshift adds at the beginning.

numbers.shift();
console.log(numbers); // [ 10, 20, 30 ] - shift removes from the beginning.

/* 2.1 push vs concat */
const pushExample = [1, 2, 3];
pushExample.push(4);
console.log(pushExample); // [ 1, 2, 3, 4 ]

const pushLengthExample = [1, 2, 3, 4];
const newLength = pushLengthExample.push(5);
console.log(newLength); // 5
console.log(pushLengthExample); // [ 1, 2, 3, 4, 5 ]

const concatFirst = [1, 2, 3];
const concatSecond = [4, 5];
const concatResult = concatFirst.concat(concatSecond);
console.log(concatResult); // [ 1, 2, 3, 4, 5 ]
console.log(concatFirst); // [ 1, 2, 3 ] - original array is unchanged.

const pushArrayExample = [1, 2, 3];
pushArrayExample.push([4, 5]);
console.log(pushArrayExample); // [ 1, 2, 3, [ 4, 5 ] ]

const concatArrayExample = [1, 2, 3];
const mergedArray = concatArrayExample.concat([4, 5]);
console.log(mergedArray); // [ 1, 2, 3, 4, 5 ]

/* 2a. pop and shift remove only one item */
const endRemovalExample = [10, 20, 30, 40, 50];

endRemovalExample.pop();
console.log(endRemovalExample); // [ 10, 20, 30, 40 ] - only 50 was removed.

endRemovalExample.pop();
console.log(endRemovalExample); // [ 10, 20, 30 ] - another pop removes one more item.

const startRemovalExample = [10, 20, 30, 40, 50];

startRemovalExample.shift();
console.log(startRemovalExample); // [ 20, 30, 40, 50 ] - only 10 was removed.

startRemovalExample.shift();
console.log(startRemovalExample); // [ 30, 40, 50 ] - another shift removes one more item.

const removeMultipleFromEnd = [10, 20, 30, 40, 50];
removeMultipleFromEnd.splice(-2);
console.log(removeMultipleFromEnd); // [ 10, 20, 30 ] - splice removed 2 items from the end.

const removeMultipleFromStart = [10, 20, 30, 40, 50];
removeMultipleFromStart.splice(0, 2);
console.log(removeMultipleFromStart); // [ 30, 40, 50 ] - splice removed 2 items from the beginning.

const removeMultipleFromMiddle = [10, 20, 30, 40, 50];
removeMultipleFromMiddle.splice(2, 2);
console.log(removeMultipleFromMiddle); // [ 10, 20, 50 ] - splice removed 30 and 40 from the middle.

/* 2b. Best interview answer: remove first and last without changing original */
const interviewAges = [12, 18, 25, 15, 30];
const agesWithoutFirstAndLast = interviewAges.slice(1, -1);

console.log(agesWithoutFirstAndLast); // [ 18, 25, 15 ]
console.log(interviewAges); // [ 12, 18, 25, 15, 30 ] - original array is unchanged.

/* 3. forEach */
const names = ["Asha", "Ravi", "Meera"];

names.forEach((name, index) => {
  console.log(`${index}: ${name}`);
});

/* 4. map */
const prices = [100, 200, 300];
const pricesWithTax = prices.map((price) => price + price * 0.18);

console.log(prices); // [ 100, 200, 300 ] - original array is unchanged.
console.log(pricesWithTax); // [ 118, 236, 354 ]

/* 5. filter */
const ages = [12, 18, 25, 15, 30];
const adults = ages.filter((age) => age >= 18);

console.log(adults); // [ 18, 25, 30 ]
console.log(ages); // [ 12, 18, 25, 15, 30 ] - filter does not mutate the original array.

/* 6. reduce */
const cartPrices = [499, 999, 1499];
const total = cartPrices.reduce((sum, price) => sum + price, 0);

console.log(total); // 2997

/* 7. find */
const users = [
  { id: 1, name: "Asha", active: false },
  { id: 2, name: "Ravi", active: true },
  { id: 3, name: "Meera", active: true },
];

const activeUser = users.find((user) => user.active);
console.log(activeUser); // { id: 2, name: "Ravi", active: true }

const activeUsers = users.filter((user) => user.active);
console.log(activeUsers);
// [
//   { id: 2, name: "Ravi", active: true },
//   { id: 3, name: "Meera", active: true }
// ]

/* 8. findIndex */
const raviIndex = users.findIndex((user) => user.name === "Ravi");
console.log(raviIndex); // 1

/* 9. some */
const hasAdult = ages.some((age) => age >= 18);
console.log(hasAdult); // true - at least one age is 18 or above.

/* 10. every */
const allAdults = ages.every((age) => age >= 18);
console.log(allAdults); // false - not every age is 18 or above.

/* 11. indexOf and includes */
const skills = ["HTML", "CSS", "JavaScript", "React"];

console.log(skills.indexOf("JavaScript")); // 2
console.log(skills.indexOf("Node")); // -1 - item was not found.
console.log(skills.includes("React")); // true
console.log(skills.includes("Angular")); // false

const duplicateSkills = ["HTML", "CSS", "JavaScript", "React", "JavaScript"];
const javascriptIndexes = [];

duplicateSkills.forEach((skill, index) => {
  if (skill === "JavaScript") {
    javascriptIndexes.push(index);
  }
});

console.log(duplicateSkills.indexOf("JavaScript")); // 2 - first matching index.
console.log(duplicateSkills.lastIndexOf("JavaScript")); // 4 - last matching index.
console.log(javascriptIndexes); // [ 2, 4 ] - all matching indexes.

const indexExampleUsers = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Ravi" },
];

console.log(indexExampleUsers.indexOf({ id: 2, name: "Ravi" })); // -1 - different object reference.
console.log(indexExampleUsers.findIndex((user) => user.id === 2)); // 1 - condition matched.

/* 12. slice */
const letters = ["a", "b", "c", "d", "e"];
const middleLetters = letters.slice(1, 4);

console.log(middleLetters); // [ "b", "c", "d" ]
console.log(letters); // [ "a", "b", "c", "d", "e" ] - slice does not mutate.

/* 13. splice */
const colors = ["red", "green", "blue", "yellow"];
const removedColors = colors.splice(1, 2, "black", "white");

console.log(removedColors); // [ "green", "blue" ]
console.log(colors); // [ "red", "black", "white", "yellow" ] - splice mutates.

/* 14. sort numbers */
const scores = [100, 25, 7, 80, 45];

scores.sort((a, b) => a - b);
console.log(scores); // [ 7, 25, 45, 80, 100 ] - ascending order.

scores.sort((a, b) => b - a);
console.log(scores); // [ 100, 80, 45, 25, 7 ] - descending order.

const namesToSort = ["Ravi", "Asha", "Meera"];
const sortedNames = [...namesToSort].sort();
const localeSortedNames = [...namesToSort].sort((a, b) => a.localeCompare(b));
const reverseSortedNames = [...namesToSort].sort((a, b) => b.localeCompare(a));

console.log(sortedNames); // [ "Asha", "Meera", "Ravi" ]
console.log(localeSortedNames); // [ "Asha", "Meera", "Ravi" ]
console.log(reverseSortedNames); // [ "Ravi", "Meera", "Asha" ]
console.log(namesToSort); // [ "Ravi", "Asha", "Meera" ] - original array is unchanged.

/* 15. Sorting objects */
const students = [
  { name: "Ravi", marks: 82 },
  { name: "Asha", marks: 95 },
  { name: "Meera", marks: 76 },
];

students.sort((a, b) => b.marks - a.marks);
console.log(students); // Sorted by marks from high to low.

students.sort((a, b) => a.name.localeCompare(b.name));
console.log(students); // Sorted by name alphabetically.

/* 16. flat */
const nestedNumbers = [1, 2, [3, 4], [5, [6, 7]]];

console.log(nestedNumbers.flat()); // [ 1, 2, 3, 4, 5, [ 6, 7 ] ]
console.log(nestedNumbers.flat(2)); // [ 1, 2, 3, 4, 5, 6, 7 ]

const deepFlatArray = [1, [2, [3, 4]], 5, [6, 7]];
const deepFlatResult = deepFlatArray.flat(Infinity);

console.log(deepFlatResult); // [ 1, 2, 3, 4, 5, 6, 7 ]

/* 17. Flattening arrays with reduce */
const nestedArray = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const flattenedArray = nestedArray.reduce(
  (result, arr) => result.concat(arr),
  [],
);

console.log(flattenedArray); // [ 1, 2, 3, 4, 5, 6 ]

const deepFlatArrayWithReduce = [1, [2, [3, 4]], 5, [6, 7]];

function flattenArray(arr) {
  return arr.reduce((result, value) => {
    return result.concat(Array.isArray(value) ? flattenArray(value) : value);
  }, []);
}

console.log(flattenArray(deepFlatArrayWithReduce)); // [ 1, 2, 3, 4, 5, 6, 7 ]

/* 18. Removing duplicates */
const duplicateNumbers = [1, 2, 2, 3, 4, 4, 5];
const uniqueNumbers = [...new Set(duplicateNumbers)];

console.log(uniqueNumbers); // [ 1, 2, 3, 4, 5 ]

const arr = [1, 2, 2, 3, 4, 4, 5];

const uniqueArr = arr.reduce((result, value) => {
  if (!result.includes(value)) {
    result.push(value);
  }

  return result;
}, []);

console.log(uniqueArr); // [ 1, 2, 3, 4, 5 ]

/* 19. Finding duplicates */
const values = [1, 2, 2, 3, 4, 4, 5, 5, 5];
const seen = new Set();
const duplicates = new Set();

for (const value of values) {
  if (seen.has(value)) {
    duplicates.add(value);
  } else {
    seen.add(value);
  }
}

console.log([...duplicates]); // [ 2, 4, 5 ]

/* 20. Frequency counter using reduce */
const fruitList = ["apple", "banana", "apple", "orange", "banana", "apple"];

const fruitCount = fruitList.reduce((count, fruit) => {
  count[fruit] = (count[fruit] || 0) + 1;
  return count;
}, {});

console.log(fruitCount); // { apple: 3, banana: 2, orange: 1 }

/* 21. Character count using reduce */
const nameArr = ["k", "a", "r", "t", "e", "e", "k"];

const characterCount = nameArr.reduce((count, char) => {
  count[char] = (count[char] || 0) + 1;
  return count;
}, {});

console.log(characterCount); // { k: 2, a: 1, r: 1, t: 1, e: 2 }

/* 22. Count object values using reduce */
const fruitsArray = [
  { name: "apple", color: "red" },
  { name: "banana", color: "yellow" },
  { name: "apple", color: "green" },
  { name: "orange", color: "orange" },
  { name: "banana", color: "green" },
  { name: "apple", color: "red" },
];

const fruitNameCount = fruitsArray.reduce((acc, fruit) => {
  acc[fruit.name] = (acc[fruit.name] || 0) + 1;
  return acc;
}, {});

console.log(fruitNameCount); // { apple: 3, banana: 2, orange: 1 }

/* 23. Sum count only when buy is true */
const reduceArr = [
  { id: 1, name: "mango", buy: true, count: 10 },
  { id: 2, name: "mango1", buy: false, count: 11 },
  { id: 3, name: "mango2", buy: true, count: 2 },
  { id: 4, name: "mango3", buy: false, count: 2 },
  { id: 5, name: "mango4", buy: true, count: 0 },
];

const totalBuyCount = reduceArr.reduce((sum, item) => {
  if (item.buy === true) {
    return sum + item.count;
  }

  return sum;
}, 0);

console.log(totalBuyCount); // 12

const totalBuyCountShort = reduceArr.reduce((sum, item) => {
  return item.buy ? sum + item.count : sum;
}, 0);

console.log(totalBuyCountShort); // 12

/* 24. Grouping data */
const orders = [
  { id: 1, status: "delivered", total: 1200 },
  { id: 2, status: "pending", total: 900 },
  { id: 3, status: "delivered", total: 1500 },
  { id: 4, status: "cancelled", total: 300 },
];

const ordersByStatus = orders.reduce((groups, order) => {
  groups[order.status] ??= [];
  groups[order.status].push(order);
  return groups;
}, {});

console.log(ordersByStatus);

/* 25. More reduce interview examples */
const reduceNumbers = [10, 5, 20, 8, 15];

const maxNumber = reduceNumbers.reduce((max, number) => {
  return number > max ? number : max;
}, reduceNumbers[0]);

console.log(maxNumber); // 20 - largest number.

const arrMax = [2, 5, 1, 7, 3, 6];

const maxValue = arrMax.reduce((max, value) => {
  return value > max ? value : max;
}, arrMax[0]); //7

console.log(maxValue); // 7 - largest number.

const arrMaxWithMath = [2, 5, 7, 5, 9];
const maxValueWithMath = Math.max(...arrMaxWithMath);

console.log(maxValueWithMath); // 9 - largest number using Math.max and spread.

const arrMaxWithLoop = [2, 5, 7, 5, 9];

function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log("max value:", findMax(arrMaxWithLoop)); // max value: 9

/* Second largest number */
const secondLargestArray = [12, 35, 1, 10, 34, 1];

const uniqueSecondLargestArray = [...new Set(secondLargestArray)];
uniqueSecondLargestArray.sort((a, b) => b - a);

const secondLargestUsingSort = uniqueSecondLargestArray[1];

console.log(secondLargestUsingSort); // 34

/* Interview approach: second largest without sorting */
let largest = -Infinity;
let secondLargest = -Infinity;

for (const num of secondLargestArray) {
  if (num > largest) {
    secondLargest = largest;
    largest = num;
  } else if (num > secondLargest && num !== largest) {
    secondLargest = num;
  }
}

console.log(secondLargest); // 34

const minNumber = reduceNumbers.reduce((min, number) => {
  return number < min ? number : min;
}, reduceNumbers[0]);

console.log(minNumber); // 5 - smallest number.

const average =
  reduceNumbers.reduce((sum, number) => sum + number, 0) / reduceNumbers.length;

console.log(average); // 11.6

const people = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Ravi" },
  { id: 3, name: "Meera" },
];

const peopleById = people.reduce((result, person) => {
  result[person.id] = person;
  return result;
}, {});

console.log(peopleById);
console.log(peopleById[2]); // { id: 2, name: "Ravi" }

const repeatedSkills = ["HTML", "CSS", "HTML", "JavaScript", "CSS"];

const uniqueSkills = repeatedSkills.reduce((unique, skill) => {
  if (!unique.includes(skill)) {
    unique.push(skill);
  }

  return unique;
}, []);

console.log(uniqueSkills); // [ "HTML", "CSS", "JavaScript" ]

const mixedAges = [12, 18, 25, 15, 30];

const ageGroups = mixedAges.reduce(
  (groups, age) => {
    if (age >= 18) {
      groups.adults.push(age);
    } else {
      groups.minors.push(age);
    }

    return groups;
  },
  { adults: [], minors: [] },
);

console.log(ageGroups); // { adults: [ 18, 25, 30 ], minors: [ 12, 15 ] }

const customerOrders = [
  {
    id: 1,
    items: [
      { name: "Phone", price: 25000 },
      { name: "Case", price: 500 },
    ],
  },
  {
    id: 2,
    items: [
      { name: "Keyboard", price: 1500 },
      { name: "Mouse", price: 800 },
    ],
  },
];

const grandTotal = customerOrders.reduce((orderTotal, order) => {
  const itemTotal = order.items.reduce((sum, item) => sum + item.price, 0);
  return orderTotal + itemTotal;
}, 0);

console.log(grandTotal); // 27800

/* 26. Chaining map, filter, and reduce */
const products = [
  { name: "Phone", price: 25000, inStock: true },
  { name: "Laptop", price: 65000, inStock: false },
  { name: "Keyboard", price: 1500, inStock: true },
  { name: "Mouse", price: 800, inStock: true },
];

const totalInStockPrice = products
  .filter((product) => product.inStock)
  .map((product) => product.price)
  .reduce((sum, price) => sum + price, 0);

console.log(totalInStockPrice); // 27300

/* 27. Array destructuring */
const coordinates = [10, 20, 30];
const [x, y, z] = coordinates;

console.log(x); // 10
console.log(y); // 20
console.log(z); // 30

/* 28. Spread and rest */
const frontend = ["HTML", "CSS"];
const backend = ["Node", "Express"];
const fullStack = [...frontend, "JavaScript", ...backend];

console.log(fullStack); // [ "HTML", "CSS", "JavaScript", "Node", "Express" ]

const [firstSkill, ...remainingSkills] = fullStack;
console.log(firstSkill); // HTML
console.log(remainingSkills); // [ "CSS", "JavaScript", "Node", "Express" ]

/* 29. concat and join */
const firstHalf = [1, 2, 3];
const secondHalf = [4, 5, 6];
const combined = firstHalf.concat(secondHalf);

console.log(combined); // [ 1, 2, 3, 4, 5, 6 ]
console.log(combined.join("-")); // 1-2-3-4-5-6

/* 30. Array.isArray and Array.from */
console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray("hello")); // false

const lettersFromString = Array.from("hello");
console.log(lettersFromString); // [ "h", "e", "l", "l", "o" ]

const emptyArrayFromLength = Array.from({ length: 5 });
const numbersFromLength = Array.from({ length: 5 }, (_, index) => index + 1);
const evenNumbersFromLength = Array.from(
  { length: 5 },
  (_, index) => (index + 1) * 2,
);

console.log(emptyArrayFromLength); // [ undefined, undefined, undefined, undefined, undefined ]
console.log(numbersFromLength); // [ 1, 2, 3, 4, 5 ]
console.log(evenNumbersFromLength); // [ 2, 4, 6, 8, 10 ]

/* 31. at */
const animals = ["cat", "dog", "lion"];

console.log(animals.at(0)); // cat
console.log(animals.at(-1)); // lion - at can read from the end.

/* 32. fill */
const emptySlots = new Array(4).fill(0);
console.log(emptySlots); // [ 0, 0, 0, 0 ]

const sharedObjectArray = new Array(3).fill({});
sharedObjectArray[0].name = "test";

console.log(sharedObjectArray);
// [
//   { name: "test" },
//   { name: "test" },
//   { name: "test" }
// ]

console.log(sharedObjectArray[0] === sharedObjectArray[1]); // true
console.log(sharedObjectArray[1] === sharedObjectArray[2]); // true

const separateObjectArray = Array.from({ length: 3 }, () => ({}));
separateObjectArray[0].name = "test";

console.log(separateObjectArray);
// [
//   { name: "test" },
//   {},
//   {}
// ]

/* 33. Mutation vs non-mutation */
const original = [3, 1, 2];
const sortedCopy = [...original].sort((a, b) => a - b);

console.log(original); // [ 3, 1, 2 ] - original is unchanged.
console.log(sortedCopy); // [ 1, 2, 3 ]

/* 34. Reverse array */
const revArr = [1, 2, 3, 4, 5];
const reversedArr = [...revArr].reverse();

console.log(reversedArr); // [ 5, 4, 3, 2, 1 ]
console.log(revArr); // [ 1, 2, 3, 4, 5 ] - original array is unchanged.

const manualReverseArray = [1, 2, 3, 4, 5];
const manualReversedArray = [];

for (let i = manualReverseArray.length - 1; i >= 0; i--) {
  manualReversedArray.push(manualReverseArray[i]);
}

console.log(manualReversedArray); // [ 5, 4, 3, 2, 1 ]

const recursiveReverseInput = ["b", "a", "d", "c"];

function reverseArray(arr, index = arr.length - 1, result = []) {
  if (index < 0) {
    return result;
  }

  result.push(arr[index]);
  return reverseArray(arr, index - 1, result);
}

console.log(reverseArray(recursiveReverseInput)); // [ "c", "d", "a", "b" ]

/* 35. Common interview problem: find missing numbers */
const missingNumberArray = [1, 2, 4, 5, 7];
const missingNumbers = [];

const minMissingNumber = Math.min(...missingNumberArray);
const maxMissingNumber = Math.max(...missingNumberArray);

for (let number = minMissingNumber; number <= maxMissingNumber; number++) {
  if (!missingNumberArray.includes(number)) {
    missingNumbers.push(number);
  }
}

console.log(missingNumbers); // [ 3, 6 ]

/* 36. Common interview problem: two sum - brute force approach */
function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // [ 0, 1 ]

/* 37. Common interview problem: two sum - optimized approach */
const nums = [2, 7, 11, 15];
const target = 9;
const indexesByValue = {};
let twoSumResult = [];

for (let index = 0; index < nums.length; index++) {
  const current = nums[index];
  const needed = target - current;

  if (indexesByValue[needed] !== undefined) {
    twoSumResult = [indexesByValue[needed], index];
    break;
  }

  indexesByValue[current] = index;
}

console.log(twoSumResult); // [ 0, 1 ] because nums[0] + nums[1] is 9.

/* 38. Common interview problem: Fibonacci sequence values in an array */
function fibonacciSequence(n) {
  const result = [];
  let first = 0;
  let second = 1;

  for (let i = 1; i <= n; i++) {
    result.push(first);

    const next = first + second;
    first = second;
    second = next;
  }

  return result;
}

console.log(fibonacciSequence(10));
// Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
// Explanation: Add first to the array, calculate next as first + second, then move first and second forward.

/* 39. Common interview problem: remove numbers and sort strings without sort() */
function getSortedStrings(arr) {
  const strings = [];

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === "string") {
      strings.push(arr[i]);
    }
  }

  for (let i = 0; i < strings.length; i++) {
    for (let j = i + 1; j < strings.length; j++) {
      if (strings[i] > strings[j]) {
        const temp = strings[i];
        strings[i] = strings[j];
        strings[j] = temp;
      }
    }
  }

  return strings;
}

console.log(getSortedStrings([10, "b", 5, "a", "d", 2, "c"]));
// Output: ["a", "b", "c", "d"]
// Explanation: First keep only string values, then compare each string and swap them into alphabetical order.
