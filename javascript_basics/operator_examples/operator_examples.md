# JavaScript Operator Examples

This file explains the examples from `script.js` in simple words. Operators are symbols or keywords that perform actions on values, such as adding numbers, comparing values, or choosing fallback values.

## OR Operator (`||`)

The OR operator returns the first truthy value. If every value is falsy, it returns the last value.

```js
console.log(true || false); // true
console.log(10 || 0); // 10
console.log("" || 0 || 5); // 5
console.log(false || 0 || undefined || "" || null); // null
console.log("guest" || "admin"); // guest
```

Falsy values in JavaScript are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. Most other values are truthy.

Falsy means the value behaves like `false` when it is used in a boolean place like `if`, `||`, `&&`, or `!`.

```js
if (0) {
  console.log("runs");
} else {
  console.log("does not run");
}
```

Output:

```js
does not run
```

because `0` is falsy.

All falsy values:

```js
console.log(Boolean(false)); // false
console.log(Boolean(0)); // false
console.log(Boolean(-0)); // false
console.log(Boolean(0n)); // false
console.log(Boolean("")); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false
```

Meaning of each:

```txt
false     -> actual boolean false
0         -> number zero
-0        -> negative zero
0n        -> BigInt zero
""        -> empty string
null      -> intentionally empty value
undefined -> missing/not assigned value
NaN       -> invalid number
```

Most other values are truthy.

```js
console.log(Boolean(true)); // true
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean("hello")); // true
console.log(Boolean("0")); // true
console.log(Boolean("false")); // true
console.log(Boolean(" ")); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true
```

Important interview points:

```js
console.log(Boolean("")); // false
console.log(Boolean(" ")); // true
```

`""` is false because it has no characters. `" "` is true because it has one space character.

```js
console.log(Boolean(0)); // false
console.log(Boolean("0")); // true
```

`0` is a number zero. `"0"` is a non-empty string.

```js
console.log(Boolean([])); // true
console.log(Boolean({})); // true
```

Empty arrays and empty objects are truthy because they are objects.

Simple rule: only a small fixed list of values are falsy. Everything else is truthy.

In this example:

```js
console.log("" || 0 || 5); // 5
```

`||` checks from left to right and returns the first truthy value.

```txt
"" -> falsy, skip
0  -> falsy, skip
5  -> truthy, return 5
```

An empty string `""` is falsy because JavaScript treats empty or no text as a false-like value in boolean checks.

```js
console.log(Boolean("")); // false
```

But any non-empty string is truthy:

```js
console.log(Boolean("hello")); // true
console.log(Boolean("0")); // true
console.log(Boolean("false")); // true
```

Important difference:

```js
console.log(Boolean("")); // false
console.log(Boolean(" ")); // true
console.log(Boolean("0")); // true
```

`""` is falsy because it has no characters. `" "` is truthy because it has one space character. `"0"` is truthy because it is a string with one character.

Simple rule: empty string means no value/text, so JavaScript treats it as falsy. Any non-empty string is truthy, even `"0"`, `"false"`, or `" "`.

For this example:

```js
console.log(false || 0 || undefined || "" || null); // null
```

all values are falsy:

```txt
false     -> falsy
0         -> falsy
undefined -> falsy
""        -> falsy
null      -> falsy
```

JavaScript checks from left to right:

```txt
false     -> falsy, skip
0         -> falsy, skip
undefined -> falsy, skip
""        -> falsy, skip
null      -> falsy, no truthy value found
```

Because no truthy value is found, `||` returns the last value:

```js
null
```

`undefined` is falsy because it means a value is missing or not assigned.

```js
let name;

console.log(name); // undefined
console.log(Boolean(name)); // false
```

`null` is falsy because it means intentionally empty or no value.

```js
let user = null;

console.log(user); // null
console.log(Boolean(user)); // false
```

Difference:

```txt
undefined -> value is missing / not assigned
null      -> developer intentionally set empty value
```

Both are falsy:

```js
console.log(Boolean(undefined)); // false
console.log(Boolean(null)); // false
```

Interview answer: `undefined` is falsy because it means no value has been assigned. `null` is falsy because it means intentionally empty or no value. In an OR chain, if all values are falsy, JavaScript returns the last value.

## AND Operator (`&&`)

The AND operator returns the first falsy value. If every value is truthy, it returns the last value.

```js
console.log(false && true); // false
console.log(10 && 0); // 0
console.log("hello" && 100 && true); // true
console.log("hello" && 5 && undefined && 0); // undefined
console.log("user" && "profile"); // profile
```

This is commonly used to run something only when the first condition is truthy.

## NOT Operator (`!`)

The NOT operator converts a value to a boolean and reverses it. Double NOT (`!!`) converts a value to its boolean form.

```js
console.log(!100); // false
console.log(!!100); // true
console.log(!""); // true
```

## Nullish Coalescing Operator (`??`)

The nullish coalescing operator returns the right-side value only when the left-side value is `null` or `undefined`.

```js
console.log(null ?? "default"); // default
console.log(undefined ?? "default"); // default
console.log(0 ?? "default"); // 0
console.log("" ?? "default"); // ""
```

Interview point: `||` checks for any falsy value, but `??` checks only for `null` or `undefined`.

```js
console.log(0 || 10); // 10
console.log(0 ?? 10); // 0
```

## Equality Operators (`==`, `===`)

Loose equality (`==`) allows type conversion. Strict equality (`===`) does not allow type conversion.

```js
console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(null == undefined); // true
console.log(null === undefined); // false
console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true
```

### `==` vs `===`

`==` is called loose equality. It compares values after type conversion.

`===` is called strict equality. It compares both value and type without type conversion.

```js
console.log(5 == "5"); // true
```

Here, `5` is a number and `"5"` is a string. With `==`, JavaScript converts `"5"` to number `5`.

So it becomes:

```js
5 == 5
```

Output:

```js
true
```

With strict equality:

```js
console.log(5 === "5"); // false
```

JavaScript does not convert types.

```txt
value: 5 and "5"
type: number and string
```

Types are different, so the output is `false`.

### `null == undefined`

```js
console.log(null == undefined); // true
```

This is true because JavaScript has a special loose equality rule:

```txt
null and undefined are loosely equal to each other.
```

Both represent no value:

```txt
undefined -> value is missing / not assigned
null      -> developer intentionally set empty value
```

But they are not loosely equal to other falsy values:

```js
console.log(null == 0); // false
console.log(null == false); // false
console.log(undefined == 0); // false
console.log(undefined == false); // false
```

With strict equality:

```js
console.log(null === undefined); // false
```

because their types are different:

```js
console.log(typeof null); // object
console.log(typeof undefined); // undefined
```

### `NaN`

`NaN` means Not-a-Number. It appears when JavaScript tries to do a numeric operation but cannot produce a valid number.

```js
console.log(Number("abc")); // NaN
console.log(0 / 0); // NaN
console.log(Math.sqrt(-1)); // NaN
console.log("hello" * 2); // NaN
```

Even though it means Not-a-Number, its type is `number`.

```js
console.log(typeof NaN); // number
```

Important rule:

```js
console.log(NaN === NaN); // false
```

`NaN` is the only JavaScript value that is not equal to itself.

Do not check `NaN` like this:

```js
value === NaN; // wrong
```

Use `Number.isNaN()`:

```js
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN("abc")); // false
console.log(Number.isNaN(Number("abc"))); // true
```

Difference between `isNaN()` and `Number.isNaN()`:

```js
console.log(isNaN("abc")); // true
console.log(Number.isNaN("abc")); // false
```

`isNaN("abc")` first converts `"abc"` to a number. `Number("abc")` becomes `NaN`, so it returns `true`.

`Number.isNaN("abc")` checks whether the value is actually `NaN` without converting, so it returns `false`.

`Object.is()` can also compare `NaN`:

```js
console.log(Object.is(NaN, NaN)); // true
```

Interview point: Prefer `===` in real projects because it avoids unexpected type conversion.

Interview answer: use `===` in real projects because it avoids unexpected type conversion. `==` performs type coercion, so values like `5` and `"5"` can become equal. `null == undefined` is true because of a special loose equality rule. `NaN` is not equal to itself, so use `Number.isNaN()` or `Object.is()` to check it.

## Comparison Operators

Comparison operators return boolean values.

```js
console.log(10 > 5); // true
console.log("10" > 5); // true
console.log("apple" > "banana"); // false
console.log(2 < 3 < 4); // true
console.log(4 > 3 > 2); // false
```

JavaScript converts a numeric string like `"10"` to number `10` when you use comparison operators that expect numeric comparison:

```js
>
<
>=
<=
```

Example:

```js
console.log("10" > 5); // true
```

Here one side is a string and the other side is a number. JavaScript tries numeric comparison:

```js
Number("10") > 5
```

So it becomes:

```js
10 > 5
```

More examples:

```js
console.log("20" > 10); // true
console.log("5" < 10); // true
console.log("10" >= 10); // true
console.log("3" <= 2); // false
```

It also converts numeric strings with arithmetic operators except `+`:

```js
console.log("10" - 2); // 8
console.log("10" * 2); // 20
console.log("10" / 2); // 5
```

Important: when both values are strings and you use comparison, JavaScript compares them as strings, not numbers.

```js
console.log("10" > "5"); // false
```

Why? Both are strings, so JavaScript compares character by character:

```txt
"1" is compared with "5"
"1" comes before "5"
```

If you want numeric comparison, convert manually:

```js
console.log(Number("10") > Number("5")); // true
```

If the string cannot become a valid number:

```js
console.log("abc" > 5); // false
```

because:

```js
Number("abc"); // NaN
```

Any comparison with `NaN` gives `false`:

```js
console.log(NaN > 5); // false
console.log(NaN < 5); // false
console.log(NaN == 5); // false
```

Special cases:

```js
console.log("" > -1); // true
```

because:

```js
Number(""); // 0
```

So:

```js
0 > -1; // true
```

Another example:

```js
console.log(" " >= 0); // true
```

because:

```js
Number(" "); // 0
```

Simple rule:

```txt
With >, <, >=, <=:
- number + numeric string -> string converts to number
- string + string -> compared alphabetically/lexicographically
- invalid numeric string -> becomes NaN, comparison is false
```

Interview point: chained comparisons do not work like mathematics in JavaScript. `4 > 3 > 2` first becomes `true > 2`, then `1 > 2`, which is `false`.

## Arithmetic and Unary Operators

Arithmetic operators perform math operations. The `+` operator can also concatenate strings.

```js
console.log(2 + 3); // 5
console.log("2" + 3); // 23
console.log("10" - 3); // 7
console.log(2 ** 3); // 8
console.log(10 % 3); // 1
console.log(+"42"); // 42
```

Interview point: `+` with a string usually creates a string, while `-`, `*`, and `/` usually convert numeric strings into numbers.

## Increment and Decrement Operators

Pre-increment changes the value first and then returns it. Post-increment returns the value first and then changes it.

```js
let count = 5;
console.log(++count); // 6
console.log(count++); // 6
console.log(count); // 7
console.log(--count); // 6
console.log(count--); // 6
console.log(count); // 5
```

## Assignment Operators

Assignment operators update a variable using its current value.

```js
let score = 10;
console.log((score += 5)); // 15
console.log((score -= 3)); // 12
console.log((score *= 2)); // 24
console.log((score /= 4)); // 6
console.log((score %= 4)); // 2
```

## Logical Assignment Operators

Logical assignment operators are shorthand forms of logical checks plus assignment.

```js
let username = "";
username ||= "Guest";
console.log(username); // Guest

let retryCount = 0;
retryCount ??= 3;
console.log(retryCount); // 0

let isLoggedIn = true;
isLoggedIn &&= "Dashboard";
console.log(isLoggedIn); // Dashboard
```

`||=` assigns when the current value is falsy. `??=` assigns only when the current value is `null` or `undefined`. `&&=` assigns when the current value is truthy.

## Ternary Operator

The ternary operator is a short form of `if...else`.

```js
const age = 20;
console.log(age >= 18 ? "Adult" : "Minor"); // Adult
```

Use it for simple conditions. For complex logic, `if...else` is usually easier to read.

## Optional Chaining Operator (`?.`)

Optional chaining safely reads nested properties. If a property does not exist, it returns `undefined` instead of throwing an error.

```js
const user = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
};

console.log(user.address?.city); // Hyderabad
console.log(user.profile?.email); // undefined
```

This is useful when working with API responses where some fields may be missing.

## Bitwise Operators

Bitwise operators work on binary representations of numbers.

```js
console.log(5 & 1); // 1
console.log(5 | 1); // 5
console.log(5 ^ 1); // 4
console.log(5 << 1); // 10
console.log(5 >> 1); // 2
```

Binary means numbers are represented using only `0` and `1`.

```txt
5 -> 0101
1 -> 0001
```

### Bitwise AND `&`

```js
console.log(5 & 1); // 1
```

`&` returns `1` only when both bits are `1`.

```txt
0101
0001
----
0001
```

`0001` is decimal `1`.

### Bitwise OR `|`

```js
console.log(5 | 1); // 5
```

`|` returns `1` when at least one bit is `1`.

```txt
0101
0001
----
0101
```

`0101` is decimal `5`.

### Bitwise XOR `^`

```js
console.log(5 ^ 1); // 4
```

`^` returns `1` only when bits are different.

```txt
0101
0001
----
0100
```

`0100` is decimal `4`.

### Left Shift `<<`

```js
console.log(5 << 1); // 10
```

Left shift moves bits to the left.

```txt
5      -> 0101
5 << 1 -> 1010
```

`1010` is decimal `10`.

Simple meaning:

```txt
x << 1 is like x * 2
```

### Right Shift `>>`

```js
console.log(5 >> 1); // 2
```

Right shift moves bits to the right.

```txt
5      -> 0101
5 >> 1 -> 0010
```

`0010` is decimal `2`.

Simple meaning:

```txt
x >> 1 is like Math.floor(x / 2)
```

Quick table:

```txt
Operator | Meaning
&        | AND: 1 only if both bits are 1
|        | OR: 1 if at least one bit is 1
^        | XOR: 1 if bits are different
<<       | left shift: move bits left
>>       | right shift: move bits right
```

These are less common in everyday frontend work, but they can appear in interview questions and low-level logic.

They can appear in flags, permissions, binary masks, performance tricks, low-level logic, and coding interviews.

Interview answer: bitwise operators convert numbers to binary and operate on each bit. `&` compares bits with AND, `|` with OR, `^` with XOR, `<<` shifts bits left, and `>>` shifts bits right.

## `typeof` Operator

The `typeof` operator returns the type of a value.

```js
console.log(typeof "hello"); // string
console.log(typeof 100); // number
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof null); // object
console.log(typeof []); // object
console.log(Array.isArray([])); // true
```

Interview point: `typeof null` returns `"object"` because of an old JavaScript behavior kept for compatibility. Use `Array.isArray()` to check arrays.

## Useful Interview Examples

### `||` vs `??`

```js
const value = 0;

console.log(value || 100); // 100
console.log(value ?? 100); // 0
```

Use `??` when `0`, `false`, or `""` are valid values and should not be replaced.

### Strict Equality Is Safer

```js
console.log(false == 0); // true
console.log(false === 0); // false
```

Loose equality converts types before comparison. Strict equality compares both value and type.

### `NaN` Check

```js
console.log(NaN === NaN); // false
console.log(Number.isNaN(NaN)); // true
```

Use `Number.isNaN()` when you need to check whether a value is really `NaN`.

### Object Comparison

```js
console.log({} === {}); // false

const person = {};
console.log(person === person); // true
```

Objects are compared by reference, not by their contents.

### Operator Precedence

```js
console.log(2 + 3 * 4); // 14
console.log((2 + 3) * 4); // 20
```

Multiplication runs before addition. Parentheses make the intended order clear.
