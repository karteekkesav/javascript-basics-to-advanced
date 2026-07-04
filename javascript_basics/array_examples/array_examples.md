# JavaScript Array Examples

Arrays store ordered lists of values.

```js
const fruits = ["apple", "banana", "orange"];
```

Each value has an index. Array indexes start from `0`.

```js
console.log(fruits[0]); // apple
console.log(fruits.length); // 3
```

Arrays are used for lists of users, products, numbers, search results, cart items, API data, and many interview problems.

## 1. Basic Array

```js
const fruits = ["apple", "banana", "orange"];

console.log(fruits[0]); // apple
console.log(fruits[1]); // banana
console.log(fruits[2]); // orange
```

Important point: the first item is at index `0`, not index `1`.

## 2. Adding and Removing Items

```js
const numbers = [10, 20, 30];

numbers.push(40);
numbers.pop();
numbers.unshift(5);
numbers.shift();
```

Meaning:

- `push` adds an item at the end.
- `pop` removes an item from the end.
- `unshift` adds an item at the beginning.
- `shift` removes an item from the beginning.

Interview point: these methods mutate the original array.

### `push()` vs `concat()`

Both `push()` and `concat()` can add items, but they behave differently.

`push()` mutates the original array:

```js
const pushExample = [1, 2, 3];

pushExample.push(4);

console.log(pushExample); // [1, 2, 3, 4]
```

`push()` changes the same array. It also returns the new length:

```js
const pushLengthExample = [1, 2, 3, 4];
const newLength = pushLengthExample.push(5);

console.log(newLength); // 5
console.log(pushLengthExample); // [1, 2, 3, 4, 5]
```

`concat()` does not mutate the original array:

```js
const concatFirst = [1, 2, 3];
const concatSecond = [4, 5];

const concatResult = concatFirst.concat(concatSecond);

console.log(concatResult); // [1, 2, 3, 4, 5]
console.log(concatFirst); // [1, 2, 3]
```

Important difference when adding an array:

```js
const pushArrayExample = [1, 2, 3];

pushArrayExample.push([4, 5]);

console.log(pushArrayExample); // [1, 2, 3, [4, 5]]
```

`push([4, 5])` adds the whole array as one item.

```js
const concatArrayExample = [1, 2, 3];
const mergedArray = concatArrayExample.concat([4, 5]);

console.log(mergedArray); // [1, 2, 3, 4, 5]
```

`concat([4, 5])` merges the array items into a new array.

Interview answer: `push()` modifies the original array and returns the new length. `concat()` does not modify the original array and returns a new merged array.

### Can `pop` and `shift` Remove More Than One Item?

No. `pop()` and `shift()` remove only one item at a time.

```js
const numbers = [10, 20, 30, 40, 50];

numbers.pop();
console.log(numbers); // [ 10, 20, 30, 40 ]

numbers.pop();
console.log(numbers); // [ 10, 20, 30 ]
```

Each `pop()` removes only one item from the end.

```js
const numbers = [10, 20, 30, 40, 50];

numbers.shift();
console.log(numbers); // [ 20, 30, 40, 50 ]

numbers.shift();
console.log(numbers); // [ 30, 40, 50 ]
```

Each `shift()` removes only one item from the beginning.

If you want to remove more than one item, use `splice()`.

Remove 2 items from the end:

```js
const numbers = [10, 20, 30, 40, 50];

numbers.splice(-2);

console.log(numbers); // [ 10, 20, 30 ]
```

Remove 2 items from the beginning:

```js
const numbers = [10, 20, 30, 40, 50];

numbers.splice(0, 2);

console.log(numbers); // [ 30, 40, 50 ]
```

Remove 2 items from the middle:

```js
const numbers = [10, 20, 30, 40, 50];

numbers.splice(2, 2);

console.log(numbers); // [ 10, 20, 50 ]
```

In `splice(2, 2)`, the first `2` means start at index `2`, and the second `2` means remove two items.

Interview point: `pop()` and `shift()` remove one item per call. `splice()` can remove multiple items in one call.

### Best Interview Answer: Remove First and Last Value

If you want to remove the first and last value without changing the original array, use `slice(1, -1)`.

```js
const ages = [12, 18, 25, 15, 30];

const result = ages.slice(1, -1);

console.log(result); // [ 18, 25, 15 ]
console.log(ages); // [ 12, 18, 25, 15, 30 ]
```

Explanation:

- `1` means start from index `1`, so `12` is skipped.
- `-1` means stop before the last item, so `30` is skipped.
- `slice()` returns a new array and does not mutate the original array.

## 3. `forEach`

`forEach` runs a function for every item in the array.

```js
const names = ["Asha", "Ravi", "Meera"];

names.forEach((name, index) => {
  console.log(`${index}: ${name}`);
});
```

Use `forEach` when you want to perform an action, such as printing values.

Interview point: `forEach` does not return a new array.

## 4. `map`

`map` transforms every item and returns a new array.

```js
const prices = [100, 200, 300];
const pricesWithTax = prices.map((price) => price + price * 0.18);

console.log(pricesWithTax); // [ 118, 236, 354 ]
```

Use `map` when the output array should have the same number of items as the input array.

Interview point:

```js
map = transform each item
```

## 5. `filter`

`filter` keeps only the items that match a condition.

```js
const ages = [12, 18, 25, 15, 30];
const adults = ages.filter((age) => age >= 18);

console.log(adults); // [ 18, 25, 30 ]
```

Use `filter` when you want fewer items than the original array.

Interview point:

```js
filter = keep matching items
```

## 6. `reduce`

`reduce` converts an array into one final value.

```js
const cartPrices = [499, 999, 1499];
const total = cartPrices.reduce((sum, price) => sum + price, 0);

console.log(total); // 2997
```

Here:

- `sum` stores the running total.
- `price` is the current item.
- `0` is the initial value.

Step by step:

```js
sum = 0, price = 499  => 499
sum = 499, price = 999 => 1498
sum = 1498, price = 1499 => 2997
```

Interview point:

```js
reduce = combine all items into one result
```

## 7. `find`

`find` returns the first item that matches a condition.

```js
const users = [
  { id: 1, name: "Asha", active: false },
  { id: 2, name: "Ravi", active: true },
  { id: 3, name: "Meera", active: true },
];

const activeUser = users.find((user) => user.active);
```

Output:

```js
{ id: 2, name: "Ravi", active: true }
```

`users` is an array of objects. Each object represents one user:

```js
{ id: 1, name: "Asha", active: false }
```

This line finds the first active user:

```js
const activeUser = users.find((user) => user.active);
```

`find()` checks each item one by one.

Step by step:

```txt
1. user = { id: 1, name: "Asha", active: false }
   user.active is false
   skip this user

2. user = { id: 2, name: "Ravi", active: true }
   user.active is true
   return this user immediately
```

It stops at Ravi because `find()` returns the first matching item.

It does not continue to Meera, even though Meera is also active.

So `activeUser` becomes:

```js
{ id: 2, name: "Ravi", active: true }
```

Important difference:

```js
find()
```

returns one item.

```js
filter()
```

returns all matching items.

Example:

```js
const activeUsers = users.filter((user) => user.active);
console.log(activeUsers);
```

Output:

```js
[
  { id: 2, name: "Ravi", active: true },
  { id: 3, name: "Meera", active: true }
]
```

## 8. `findIndex`

`findIndex` returns the index of the first matching item.

```js
const raviIndex = users.findIndex((user) => user.name === "Ravi");

console.log(raviIndex); // 1
```

If no item is found, `findIndex` returns `-1`.

## 9. `some`

`some` checks whether at least one item matches a condition.

```js
const ages = [12, 18, 25, 15, 30];
const hasAdult = ages.some((age) => age >= 18);

console.log(hasAdult); // true
```

Interview point:

```js
some = at least one item should pass
```

## 10. `every`

`every` checks whether all items match a condition.

```js
const allAdults = ages.every((age) => age >= 18);

console.log(allAdults); // false
```

Interview point:

```js
every = all items should pass
```

## 11. `indexOf`

`indexOf` returns the index of a value.

```js
const skills = ["HTML", "CSS", "JavaScript", "React"];

console.log(skills.indexOf("JavaScript")); // 2
console.log(skills.indexOf("Node")); // -1
```

If the value does not exist, it returns `-1`.

## 12. `includes`

`includes` checks whether an array contains a value.

```js
console.log(skills.includes("React")); // true
console.log(skills.includes("Angular")); // false
```

Use `includes` when you only need a true or false answer.

## 13. `slice`

`slice` copies part of an array. It does not change the original array.

```js
const letters = ["a", "b", "c", "d", "e"];
const middleLetters = letters.slice(1, 4);

console.log(middleLetters); // [ "b", "c", "d" ]
console.log(letters); // [ "a", "b", "c", "d", "e" ]
```

The start index is included. The end index is not included.

```js
slice(1, 4); // includes index 1, 2, 3
```

## 14. `splice`

`splice` adds, removes, or replaces items. It changes the original array.

```js
const colors = ["red", "green", "blue", "yellow"];
const removedColors = colors.splice(1, 2, "black", "white");

console.log(removedColors); // [ "green", "blue" ]
console.log(colors); // [ "red", "black", "white", "yellow" ]
```

Meaning:

```js
splice(1, 2, "black", "white");
```

- Start at index `1`.
- Remove `2` items.
- Add `"black"` and `"white"` at that position.

Interview point: `slice` does not mutate, but `splice` mutates.

## 15. `sort`

By default, `sort` converts values to strings and sorts them alphabetically.

```js
const scores = [100, 25, 7, 80, 45];

scores.sort();
console.log(scores); // [ 100, 25, 45, 7, 80 ] unexpected for numbers
```

For numbers, use a compare function.

```js
scores.sort((a, b) => a - b);
console.log(scores); // [ 7, 25, 45, 80, 100 ]
```

For descending order:

```js
scores.sort((a, b) => b - a);
console.log(scores); // [ 100, 80, 45, 25, 7 ]
```

Interview point: `sort` mutates the original array.

## 16. Sorting Objects

Sort objects by number:

```js
const students = [
  { name: "Ravi", marks: 82 },
  { name: "Asha", marks: 95 },
  { name: "Meera", marks: 76 },
];

students.sort((a, b) => b.marks - a.marks);
```

This sorts students from highest marks to lowest marks.

Clear explanation:

`students` is an array of objects. Each object has a `name` and `marks`.

```js
students.sort((a, b) => b.marks - a.marks);
```

The `sort()` method compares two items at a time.

Here:

- `a` is one student object.
- `b` is another student object.

Example comparison:

```js
a = { name: "Ravi", marks: 82 }
b = { name: "Asha", marks: 95 }
```

This part:

```js
b.marks - a.marks
```

becomes:

```js
95 - 82
```

The result is:

```js
13
```

Because the result is positive, `b` comes before `a`. So Asha comes before Ravi.

Final sorted array:

```js
[
  { name: "Asha", marks: 95 },
  { name: "Ravi", marks: 82 },
  { name: "Meera", marks: 76 }
]
```

Simple rule:

```js
a.marks - b.marks // ascending order
b.marks - a.marks // descending order
```

So this:

```js
students.sort((a, b) => b.marks - a.marks);
```

means: sort students from highest marks to lowest marks.

Sort objects by string:

```js
students.sort((a, b) => a.name.localeCompare(b.name));
```

`localeCompare` is useful for alphabetical sorting.

## 17. `flat`

`flat` removes nesting from arrays.

```js
const nestedNumbers = [1, 2, [3, 4], [5, [6, 7]]];

console.log(nestedNumbers.flat()); // [ 1, 2, 3, 4, 5, [ 6, 7 ] ]
console.log(nestedNumbers.flat(2)); // [ 1, 2, 3, 4, 5, 6, 7 ]
```

The number passed to `flat` is the depth.

For deeply nested arrays, use `flat(Infinity)`.

```js
const flatArray = [1, [2, [3, 4]], 5, [6, 7]];

const result = flatArray.flat(Infinity);

console.log(result); // [1, 2, 3, 4, 5, 6, 7]
```

Explanation:

- `flat()` removes one level by default.
- `flat(2)` removes two levels.
- `flat(Infinity)` removes all nested levels.

Interview point: `flat(Infinity)` is the simplest built-in way to fully flatten a deeply nested array.

## 18. Flattening Arrays with `reduce`

Flattening means converting nested arrays into one simple array.

```js
const nestedArray = [
  [1, 2],
  [3, 4],
  [5, 6],
];

const flattenedArray = nestedArray.reduce((result, arr) => {
  return result.concat(arr);
}, []);

console.log(flattenedArray); // [ 1, 2, 3, 4, 5, 6 ]
```

Here:

- `result` starts as `[]`.
- Each inner array is joined to `result`.
- Final output is one flat array.

For deeper nested arrays, use `reduce` with recursion.

```js
const flatArray = [1, [2, [3, 4]], 5, [6, 7]];

function flattenArray(arr) {
  return arr.reduce((result, value) => {
    return result.concat(Array.isArray(value) ? flattenArray(value) : value);
  }, []);
}

console.log(flattenArray(flatArray)); // [1, 2, 3, 4, 5, 6, 7]
```

How it works:

- `reduce` builds the final flattened array.
- `result` starts as an empty array `[]`.
- `value` is the current item.
- If `value` is an array, `flattenArray(value)` is called again.
- If `value` is not an array, it is added directly.
- `concat` joins the flattened value into `result`.

Important line:

```js
return result.concat(Array.isArray(value) ? flattenArray(value) : value);
```

Meaning:

- `Array.isArray(value)` checks whether the current value is an array.
- If it is an array, recursively flatten it.
- If it is not an array, use the value directly.
- `concat` adds the value or flattened values into the final result.

Step-by-step idea:

```js
1              -> add 1
[2, [3, 4]]    -> flatten again
5              -> add 5
[6, 7]         -> flatten again
```

Final result:

```js
[1, 2, 3, 4, 5, 6, 7]
```

Interview point: if the interviewer says "do not use `flat`", recursive `reduce` is a strong answer because it works for any nesting depth.

## 19. Removing Duplicates

The easiest way to remove duplicates is using `Set`.

```js
const duplicateNumbers = [1, 2, 2, 3, 4, 4, 5];
const uniqueNumbers = [...new Set(duplicateNumbers)];

console.log(uniqueNumbers); // [ 1, 2, 3, 4, 5 ]
```

`Set` stores only unique values. Spread syntax converts it back into an array.

You can also remove duplicates using `reduce` without using `Set`.

```js
const arr = [1, 2, 2, 3, 4, 4, 5];

const uniqueArr = arr.reduce((result, value) => {
  if (!result.includes(value)) {
    result.push(value);
  }

  return result;
}, []);

console.log(uniqueArr); // [1, 2, 3, 4, 5]
```

Explanation:

- `result` starts as an empty array `[]`.
- For each `value`, check whether it already exists in `result`.
- If it does not exist, push it into `result`.
- If it already exists, skip it.

Step-by-step idea:

```js
value = 1 // result does not include 1, so push it
value = 2 // result does not include 2, so push it
value = 2 // result already includes 2, so skip it
```

Interview point: this approach is useful when the interviewer asks you to remove duplicates without using `Set`.

## 20. Finding Duplicates

This example finds values that appear more than once.

```js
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
```

How it works:

- `seen` stores values we have already visited.
- `duplicates` stores values that appear again.
- `Set` prevents duplicate duplicate-values.

## 21. Frequency Counter

A frequency counter counts how many times each value appears.

```js
const fruitList = ["apple", "banana", "apple", "orange", "banana", "apple"];

const fruitCount = fruitList.reduce((count, fruit) => {
  count[fruit] = (count[fruit] || 0) + 1;
  return count;
}, {});

console.log(fruitCount); // { apple: 3, banana: 2, orange: 1 }
```

For the first `"apple"`:

```js
count["apple"] = (undefined || 0) + 1;
count["apple"] = 1;
```

`undefined` appears because `apple` does not exist in the object yet.

This pattern is useful for:

- Counting characters.
- Checking anagrams.
- Finding repeated numbers.
- Counting votes.

## 22. Character Count Using `reduce`

This example counts how many times each character appears in an array.

```js
const nameArr = ["k", "a", "r", "t", "e", "e", "k"];

const characterCount = nameArr.reduce((count, char) => {
  count[char] = (count[char] || 0) + 1;
  return count;
}, {});

console.log(characterCount); // { k: 2, a: 1, r: 1, t: 1, e: 2 }
```

Output:

```js
{
  k: 2,
  a: 1,
  r: 1,
  t: 1,
  e: 2
}
```

Important line:

```js
count[char] = (count[char] || 0) + 1;
```

This means:

- If the character already exists in `count`, take its current count and add `1`.
- If the character does not exist yet, use `0` and add `1`.

At the beginning, `count` is an empty object:

```js
{}
```

For the first `"k"`, JavaScript checks:

```js
count["k"]
```

But `k` is not available in the object yet, so JavaScript returns:

```js
undefined
```

That is why this line:

```js
count[char] = (count[char] || 0) + 1;
```

becomes:

```js
count["k"] = (undefined || 0) + 1;
```

`undefined` is falsy, so `undefined || 0` returns `0`.

```js
count["k"] = 0 + 1;
count["k"] = 1;
```

After the first `"k"`, the object becomes:

```js
{
  k: 1
}
```

When `"k"` appears again later, `count["k"]` is no longer `undefined`. It is `1`.

```js
count["k"] = (1 || 0) + 1;
count["k"] = 2;
```

Final result:

```js
{
  k: 2,
  a: 1,
  r: 1,
  t: 1,
  e: 2
}
```

Interview point: this is the same frequency-counter pattern used for counting fruits, votes, letters, repeated numbers, and anagram problems.

## 23. Count Object Values Using `reduce`

This example counts fruit names from an array of objects.

```js
const fruitsArray = [
  { name: "apple", color: "red" },
  { name: "banana", color: "yellow" },
  { name: "apple", color: "green" },
  { name: "orange", color: "orange" },
  { name: "banana", color: "green" },
  { name: "apple", color: "red" },
];

const result = fruitsArray.reduce((acc, fruit) => {
  acc[fruit.name] = (acc[fruit.name] || 0) + 1;
  return acc;
}, {});

console.log(result); // { apple: 3, banana: 2, orange: 1 }
```

Here, `fruit.name` is used as the object key.

For the first item:

```js
fruit = { name: "apple", color: "red" }
```

This line:

```js
acc[fruit.name] = (acc[fruit.name] || 0) + 1;
```

becomes:

```js
acc["apple"] = (undefined || 0) + 1;
acc["apple"] = 1;
```

When `"apple"` appears again, the old count is used:

```js
acc["apple"] = (1 || 0) + 1;
acc["apple"] = 2;
```

Final result:

```js
{
  apple: 3,
  banana: 2,
  orange: 1
}
```

Interview point: this pattern is useful when you need to count objects by a specific property, such as `name`, `category`, `status`, `role`, or `type`.

## 24. Sum Count Only When `buy` Is `true`

This example adds the `count` values only for items where `buy` is `true`.

```js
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
```

Only these items are counted:

```js
{ id: 1, name: "mango", buy: true, count: 10 }
{ id: 3, name: "mango2", buy: true, count: 2 }
{ id: 5, name: "mango4", buy: true, count: 0 }
```

So the calculation is:

```js
10 + 2 + 0 = 12
```

Step-by-step idea:

- `sum` starts from `0`.
- If `item.buy === true`, add `item.count` to `sum`.
- If `item.buy === false`, return the same `sum`.

Short version:

```js
const totalBuyCount = reduceArr.reduce((sum, item) => {
  return item.buy ? sum + item.count : sum;
}, 0);

console.log(totalBuyCount); // 12
```

Interview point: this is useful when you need to calculate a total only for matching records, such as selected products, active users, paid orders, or completed tasks.

## 25. Grouping Data

Grouping means putting items into different categories.

```js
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
```

Output shape:

```js
{
  delivered: [
    { id: 1, status: "delivered", total: 1200 },
    { id: 3, status: "delivered", total: 1500 }
  ],
  pending: [
    { id: 2, status: "pending", total: 900 }
  ],
  cancelled: [
    { id: 4, status: "cancelled", total: 300 }
  ]
}
```

Important line:

```js
groups[order.status] ??= [];
```

This means: if this status does not exist yet, create an empty array for it.

Clear explanation:

The goal is to group orders based on their `status`.

This:

```js
const orders = [
  { id: 1, status: "delivered", total: 1200 },
  { id: 2, status: "pending", total: 900 },
  { id: 3, status: "delivered", total: 1500 },
  { id: 4, status: "cancelled", total: 300 },
];
```

should become this:

```js
{
  delivered: [
    { id: 1, status: "delivered", total: 1200 },
    { id: 3, status: "delivered", total: 1500 }
  ],
  pending: [
    { id: 2, status: "pending", total: 900 }
  ],
  cancelled: [
    { id: 4, status: "cancelled", total: 300 }
  ]
}
```

The `reduce` starts with an empty object:

```js
{}
```

That empty object is called `groups`.

For each order, this line runs:

```js
groups[order.status] ??= [];
```

This means: if `groups[order.status]` is `null` or `undefined`, create an empty array for it.

For the first order:

```js
{ id: 1, status: "delivered", total: 1200 }
```

`order.status` is:

```js
"delivered"
```

So this:

```js
groups[order.status] ??= [];
```

becomes:

```js
groups["delivered"] ??= [];
```

Since `groups["delivered"]` does not exist yet, it creates:

```js
{
  delivered: []
}
```

Then this line runs:

```js
groups[order.status].push(order);
```

It pushes the current order into the `delivered` array:

```js
{
  delivered: [
    { id: 1, status: "delivered", total: 1200 }
  ]
}
```

When another delivered order comes, `groups["delivered"]` already exists, so JavaScript does not create a new array. It only pushes the new order into the existing array.

Main idea:

```js
groups[order.status]
```

uses the order status as the object key.

So:

```js
"delivered" // groups.delivered
"pending" // groups.pending
"cancelled" // groups.cancelled
```

Simple meaning:

```js
groups[order.status] ??= [];
```

Create a group if it does not exist.

```js
groups[order.status].push(order);
```

Add the current order to that group.

Interview point: this is a common grouping pattern. You can use the same idea to group users by role, products by category, tasks by status, or students by grade.

## 26. More `reduce` Interview Examples

`reduce` is powerful because it can build almost any final result from an array.

Basic syntax:

```js
array.reduce((accumulator, currentValue) => {
  return updatedAccumulator;
}, initialValue);
```

Simple meaning:

- `accumulator` stores the result so far.
- `currentValue` is the current array item.
- `initialValue` is the starting value.

### Find Maximum Number

```js
const numbers = [10, 5, 20, 8, 15];

const maxNumber = numbers.reduce((max, number) => {
  return number > max ? number : max;
}, numbers[0]);

console.log(maxNumber); // 20
```

Explanation: compare each number with the current maximum. Keep the bigger value.

Another interview example:

```js
const arrMax = [2, 5, 1, 7, 3, 6];

const maxValue = arrMax.reduce((max, value) => {
  return value > max ? value : max;
}, arrMax[0]);

console.log(maxValue); // 7
```

Step by step:

```js
max = 2
value = 2 -> max stays 2
value = 5 -> max becomes 5
value = 1 -> max stays 5
value = 7 -> max becomes 7
value = 3 -> max stays 7
value = 6 -> max stays 7
```

Final answer:

```js
7
```

Main logic:

```js
return value > max ? value : max;
```

Meaning: if the current value is greater than the current maximum, use the current value. Otherwise, keep the old maximum.

Short built-in way:

```js
const arrMax = [2, 5, 7, 5, 9];

const maxValue = Math.max(...arrMax);

console.log(maxValue); // 9
```

Explanation:

- `Math.max()` finds the largest number from given number arguments.
- `...arrMax` spreads the array values.

So this:

```js
Math.max(...arrMax)
```

becomes:

```js
Math.max(2, 5, 7, 5, 9)
```

Interview point: `Math.max(...arr)` is short and clean, but `reduce()` is useful when the interviewer wants to test array logic.

Loop-based interview approach:

```js
const arrMax = [2, 5, 7, 5, 9];

function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log("max value:", findMax(arrMax)); // max value: 9
```

Explanation:

- `max` starts with the first array value.
- The loop starts from index `1` because index `0` is already stored in `max`.
- If the current value is greater than `max`, update `max`.
- After the loop finishes, `max` contains the largest value.

Step by step:

```js
max = 2
arr[1] = 5 -> 5 > 2, so max = 5
arr[2] = 7 -> 7 > 5, so max = 7
arr[3] = 5 -> 5 > 7 is false, max stays 7
arr[4] = 9 -> 9 > 7, so max = 9
```

Interview point: this is a strong basic solution because it shows that you understand loops, indexes, comparison, and variable updates.

```js
const numbers = [10, 5, 20, 8, 15];

const findMax = numbers.reduce((max, num) => {
  if (num > max) {
    max = num;
  }
  return max;
}, 0);

console.log(findMax); //20
```

Explanation : another way to get max number

### Find Second Largest Number

This example finds the second largest number in an array.

```js
const arr = [12, 35, 1, 10, 34, 1];

const uniqueArr = [...new Set(arr)];
uniqueArr.sort((a, b) => b - a);

const secondLargest = uniqueArr[1];

console.log(secondLargest); // 34
```

Explanation:

- `Set` removes duplicate values.
- `sort((a, b) => b - a)` sorts numbers from largest to smallest.
- The largest value is at index `0`.
- The second largest value is at index `1`.

After removing duplicates:

```js
[12, 35, 1, 10, 34]
```

After sorting in descending order:

```js
[35, 34, 12, 10, 1]
```

So:

```js
uniqueArr[1]; // 34
```

Interview approach without sorting:

```js
const arr = [12, 35, 1, 10, 34, 1];

let largest = -Infinity;
let secondLargest = -Infinity;

for (const num of arr) {
  if (num > largest) {
    secondLargest = largest;
    largest = num;
  } else if (num > secondLargest && num !== largest) {
    secondLargest = num;
  }
}

console.log(secondLargest); // 34
```

Here:

- `largest` stores the biggest number found so far.
- `secondLargest` stores the second biggest number found so far.
- Both start with `-Infinity` because any normal number is greater than `-Infinity`.

Step by step:

```js
num = 12 -> largest = 12, secondLargest = -Infinity
num = 35 -> largest = 35, secondLargest = 12
num = 1  -> no change
num = 10 -> no change
num = 34 -> largest = 35, secondLargest = 34
num = 1  -> no change
```

Important part:

```js
if (num > largest) {
  secondLargest = largest;
  largest = num;
}
```

If we find a new biggest number, the old biggest number becomes the second biggest number.

This part handles numbers that are not the largest but can become second largest:

```js
else if (num > secondLargest && num !== largest) {
  secondLargest = num;
}
```

`num !== largest` avoids counting the duplicate largest value as the second largest.

About `const num` in the loop:

```js
for (const num of arr) {
  console.log(num);
}
```

`const num` cannot be reassigned inside the same loop iteration.

This is not allowed:

```js
for (const num of arr) {
  num = num + 1; // Error
}
```

But `for...of` creates a fresh `num` variable for each iteration.

So it is like:

```js
const num = 12; // first iteration
const num = 35; // second iteration
const num = 1;  // third iteration
```

We are not changing `num`. JavaScript gives a new `num` for each array value.

The variables that change are declared with `let`:

```js
let largest = -Infinity;
let secondLargest = -Infinity;
```

That is why this is allowed:

```js
secondLargest = largest;
largest = num;
```

Interview point: the one-loop approach is stronger than sorting because it finds the answer without sorting the whole array.

### Find Minimum Number

```js
const numbers = [10, 5, 20, 8, 15];

const minNumber = numbers.reduce((min, number) => {
  return number < min ? number : min;
}, numbers[0]);

console.log(minNumber); // 5
```

Explanation: compare each number with the current minimum. Keep the smaller value.

### Find Average

```js
const numbers = [10, 5, 20, 8, 15];

const average =
  numbers.reduce((sum, number) => sum + number, 0) / numbers.length;

console.log(average); // 11.6
```

Explanation: first calculate the total, then divide by the number of items.

### Convert Array to Object

This is very common when you want fast lookup by `id`.

```js
const people = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Ravi" },
  { id: 3, name: "Meera" },
];

const peopleById = people.reduce((result, person) => {
  result[person.id] = person;
  return result;
}, {});

console.log(peopleById[2]); // { id: 2, name: "Ravi" }
```

Output shape:

```js
{
  1: { id: 1, name: "Asha" },
  2: { id: 2, name: "Ravi" },
  3: { id: 3, name: "Meera" }
}
```

Clear explanation:

The original `people` value is an array of objects.

```js
const people = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Ravi" },
  { id: 3, name: "Meera" },
];
```

The `reduce` method starts with this empty object:

```js
{}
```

That empty object is stored in `result`.

First loop:

```js
person = { id: 1, name: "Asha" }
```

This line runs:

```js
result[person.id] = person;
```

Since `person.id` is `1`, it becomes:

```js
result[1] = { id: 1, name: "Asha" };
```

Now `result` is:

```js
{
  1: { id: 1, name: "Asha" }
}
```

Second loop:

```js
person = { id: 2, name: "Ravi" }
```

Since `person.id` is `2`, it becomes:

```js
result[2] = { id: 2, name: "Ravi" };
```

Now `result` is:

```js
{
  1: { id: 1, name: "Asha" },
  2: { id: 2, name: "Ravi" }
}
```

Third loop:

```js
person = { id: 3, name: "Meera" }
```

Since `person.id` is `3`, it becomes:

```js
result[3] = { id: 3, name: "Meera" };
```

Final `peopleById` becomes:

```js
{
  1: { id: 1, name: "Asha" },
  2: { id: 2, name: "Ravi" },
  3: { id: 3, name: "Meera" }
}
```

So this line:

```js
console.log(peopleById[2]);
```

directly finds the value stored at key `2`:

```js
{ id: 2, name: "Ravi" }
```

Main idea:

```js
result[person.id] = person;
```

means: use the person's `id` as the key, and store the full person object as the value.

This is useful because finding data by `id` becomes fast and simple.

### Remove Duplicates Using `reduce`

```js
const repeatedSkills = ["HTML", "CSS", "HTML", "JavaScript", "CSS"];

const uniqueSkills = repeatedSkills.reduce((unique, skill) => {
  if (!unique.includes(skill)) {
    unique.push(skill);
  }

  return unique;
}, []);

console.log(uniqueSkills); // [ "HTML", "CSS", "JavaScript" ]
```

Interview point: `Set` is shorter for removing duplicates, but this example shows how `reduce` works.

### Split Values into Groups

This is also called partitioning.

```js
const ages = [12, 18, 25, 15, 30];

const ageGroups = ages.reduce(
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
```

Explanation:

- If age is `18` or above, put it inside `adults`.
- Otherwise, put it inside `minors`.

### Nested Total

This example calculates the total price from nested order items.

```js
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
```

Explanation:

- Inner `reduce` calculates each order total.
- Outer `reduce` adds all order totals.

Interview point: nested `reduce` is useful, but keep it readable. In real projects, breaking logic into helper functions can be cleaner.

## 27. Chaining `map`, `filter`, and `reduce`

Array methods can be chained.

```js
const totalInStockPrice = products
  .filter((product) => product.inStock)
  .map((product) => product.price)
  .reduce((sum, price) => sum + price, 0);
```

Meaning:

- `filter`: keep only products that are in stock.
- `map`: take only their prices.
- `reduce`: add all prices.

This is a very common interview and real-project pattern.

## 28. Array Destructuring

Destructuring extracts array values into variables.

```js
const coordinates = [10, 20, 30];
const [x, y, z] = coordinates;

console.log(x); // 10
console.log(y); // 20
console.log(z); // 30
```

You can skip values too.

```js
const [first, , third] = coordinates;
```

## 29. Spread and Rest

Spread copies or combines arrays.

```js
const frontend = ["HTML", "CSS"];
const backend = ["Node", "Express"];
const fullStack = [...frontend, "JavaScript", ...backend];
```

Rest collects remaining values.

```js
const [firstSkill, ...remainingSkills] = fullStack;
```

Interview point: spread creates a shallow copy.

## 30. `concat` and `join`

`concat` combines arrays.

```js
const combined = [1, 2, 3].concat([4, 5, 6]);

console.log(combined); // [ 1, 2, 3, 4, 5, 6 ]
```

`join` converts an array into a string.

```js
console.log(combined.join("-")); // 1-2-3-4-5-6
```

## 31. `Array.isArray` and `Array.from`

`Array.isArray` checks whether a value is an array.

```js
console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray("hello")); // false
```

`Array.from` converts array-like or iterable values into arrays.

```js
const lettersFromString = Array.from("hello");

console.log(lettersFromString); // [ "h", "e", "l", "l", "o" ]
```

## 32. `at`

`at` reads an item by index. It also supports negative indexes.

```js
const animals = ["cat", "dog", "lion"];

console.log(animals.at(0)); // cat
console.log(animals.at(-1)); // lion
```

`animals.at(-1)` means the last item.

## 33. `fill`

`fill` fills an array with the same value.

```js
const emptySlots = new Array(4).fill(0);

console.log(emptySlots); // [ 0, 0, 0, 0 ]
```

Interview warning: when filling with objects, every position gets the same object reference.

```js
const arr = new Array(3).fill({});
arr[0].name = "test";

console.log(arr); // all objects are affected
```

## 34. Mutation vs Non-Mutation

Some array methods change the original array. Some return a new array.

Mutating methods:

- `push`
- `pop`
- `shift`
- `unshift`
- `splice`
- `sort`
- `reverse`
- `fill`

Non-mutating methods:

- `map`
- `filter`
- `reduce`
- `slice`
- `concat`
- `flat`
- `includes`
- `find`
- `some`
- `every`

Example:

```js
const original = [3, 1, 2];
const sortedCopy = [...original].sort((a, b) => a - b);

console.log(original); // [ 3, 1, 2 ]
console.log(sortedCopy); // [ 1, 2, 3 ]
```

Use spread before `sort` when you want to keep the original array unchanged.

## 35. Reverse Array

Built-in way:

```js
const revArr = [1, 2, 3, 4, 5];

const reversedArr = [...revArr].reverse();

console.log(reversedArr); // [5, 4, 3, 2, 1]
console.log(revArr); // [1, 2, 3, 4, 5]
```

Why use spread?

```js
[...revArr]
```

creates a copy of the array. Then `reverse()` changes the copied array, not the original array.

Interview point: `reverse()` mutates the array it is called on, so use spread when you want to keep the original array unchanged.

Manual interview way without `reverse()`:

```js
const revArr = [1, 2, 3, 4, 5];
const reversedArr = [];

for (let i = revArr.length - 1; i >= 0; i--) {
  reversedArr.push(revArr[i]);
}

console.log(reversedArr); // [5, 4, 3, 2, 1]
```

Explanation:

- Start from the last index: `revArr.length - 1`.
- Move backward until index `0`.
- Push each value into `reversedArr`.

Step by step:

```js
i = 4 -> push 5
i = 3 -> push 4
i = 2 -> push 3
i = 1 -> push 2
i = 0 -> push 1
```

Final result:

```js
[5, 4, 3, 2, 1]
```

Best interview answer:

```js
const reversedArr = [];

for (let i = revArr.length - 1; i >= 0; i--) {
  reversedArr.push(revArr[i]);
}
```

This shows that you understand indexes, loops, and array insertion.

## 36. Common Interview Problem: Find Missing Numbers

Problem: find the missing numbers between the smallest and largest values in the array.

```js
const arr = [1, 2, 4, 5, 7];

const missingNumbers = [];

const min = Math.min(...arr);
const max = Math.max(...arr);

for (let i = min; i <= max; i++) {
  if (!arr.includes(i)) {
    missingNumbers.push(i);
  }
}

console.log(missingNumbers); // [3, 6]
```

Explanation:

- `Math.min(...arr)` finds the smallest number.
- `Math.max(...arr)` finds the largest number.
- The `for` loop checks every number from `min` to `max`.
- `arr.includes(i)` checks whether the number exists in the array.
- If the number does not exist, push it into `missingNumbers`.

For this array:

```js
[1, 2, 4, 5, 7]
```

The loop checks:

```js
1, 2, 3, 4, 5, 6, 7
```

Missing values are:

```js
[3, 6]
```

Interview point: this approach is simple and clear when you need all missing numbers in a range.

## 37. Common Interview Problem: Two Sum

Problem: find two indexes where the values add up to the target.

This question was asked in an HCL interview.

### Brute Force Approach

This is the simple loop-based solution.

```js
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

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

How it works:

- Outer loop picks the first number.
- Inner loop checks every number after it.
- If `nums[i] + nums[j] === target`, return both indexes.
- If no pair is found, return an empty array.

Dry run:

```js
nums = [2, 7, 11, 15]
target = 9
```

First outer loop:

```js
i = 0
nums[i] = 2
```

Inner loop:

```js
j = 1
nums[j] = 7
```

Check:

```txt
nums[i] + nums[j] === target
2 + 7 === 9
true
```

So the answer is:

```js
[0, 1]
```

Interview answer:

```txt
This brute-force solution checks every possible pair. It is easy to understand, but it is not the most optimized solution.
```

Time complexity:

```txt
O(n^2)
```

Space complexity:

```txt
O(1)
```

### Optimized Approach Using Object Lookup

The optimized approach stores already visited values in an object.

```js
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

console.log(twoSumResult); // [ 0, 1 ]
```

Explanation:

- Current value is `2`.
- Needed value is `7`.
- Store `2` with its index.
- Later current value is `7`.
- Needed value is `2`.
- `2` already exists, so answer is `[0, 1]`.

Time complexity:

```txt
O(n)
```

Space complexity:

```txt
O(n)
```

Best interview answer:

```txt
First explain the brute-force approach because it is simple. Then improve it using an object or Map to reduce time complexity from O(n^2) to O(n).
```

This is a classic interview problem because it tests arrays, objects, loops, indexes, and lookup logic.

## Quick Method Summary

| Method      | Main Use                          | Mutates Original? |
| ----------- | --------------------------------- | ----------------- |
| `forEach`   | Run an action for each item       | No                |
| `map`       | Transform each item               | No                |
| `filter`    | Keep matching items               | No                |
| `reduce`    | Build one final result            | No                |
| `find`      | Get first matching item           | No                |
| `findIndex` | Get index of first match          | No                |
| `some`      | Check if at least one item passes | No                |
| `every`     | Check if all items pass           | No                |
| `sort`      | Sort items                        | Yes               |
| `indexOf`   | Find index of a value             | No                |
| `includes`  | Check if value exists             | No                |
| `flat`      | Flatten nested arrays             | No                |
| `slice`     | Copy part of array                | No                |
| `splice`    | Add/remove/replace items          | Yes               |

## Interview Summary

- Arrays are ordered lists.
- Indexes start from `0`.
- `map` transforms items.
- `filter` keeps matching items.
- `reduce` builds one final value.
- `find` returns the first matching item.
- `some` checks if at least one item passes.
- `every` checks if all items pass.
- `sort` mutates and needs a compare function for numbers.
- `slice` does not mutate.
- `splice` mutates.
- `Set` is useful for removing duplicates.
- `reduce` is useful for totals, frequency counters, and grouping.
- Spread syntax is useful for copying and combining arrays.
- Know which methods mutate the original array before interviews.
