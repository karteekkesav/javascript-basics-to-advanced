# Type Coercion

## What Is Type Coercion?

- Type coercion means JavaScript automatically converts one data type into another.
- This usually happens when we use operators like `+`, `-`, `*`, `/`, `==`, `!`, `<`, `>`, `>=`, and `<=`.
- In interviews, remember this important point:
  - `==` allows type coercion.
  - `===` does not allow type coercion.

## 1. `console.log(+true);`

```js
console.log(+true);
```

Output:

```js
1
```

- `true` is a Boolean value.
- The `+` before `true` is called the **unary plus operator**.
- Unary plus converts the value into a number.
- In JavaScript, `true` becomes `1`.
- So `+true` becomes `1`.

## 2. `console.log(typeof +true);`

```js
console.log(typeof +true);
```

Output:

```js
number
```

- First, `+true` converts `true` into `1`.
- Then `typeof` checks the type of `1`.
- The type of `1` is `number`.
- So the output is `number`.

## 3. `console.log(!"karteek");`

```js
console.log(!"karteek");
```

Output:

```js
false
```

- `"karteek"` is a non-empty string.
- Non-empty strings are **truthy** values.
- The `!` operator means **not**.
- So `!"karteek"` converts the truthy value into `false`.

## 4. `console.log(!!"karteek");`

```js
console.log(!!"karteek");
```

Output:

```js
true
```

- `"karteek"` is a non-empty string, so it is truthy.
- First `!` converts it into `false`.
- Second `!` converts `false` into `true`.
- Double NOT `!!` is commonly used to convert any value into a Boolean.

## 5. `console.log(typeof "karteek");`

```js
console.log(typeof "karteek");
```

Output:

```js
string
```

- `"karteek"` is text.
- Text values are called strings in JavaScript.
- `typeof` returns the data type of a value.
- So the output is `string`.

## 6. `console.log("5" + 2);`

```js
console.log("5" + 2);
```

Output:

```js
52
```

- `"5"` is a string.
- `2` is a number.
- When `+` is used with a string, JavaScript performs string concatenation.
- Concatenation means joining values together.
- So number `2` becomes string `"2"`.
- `"5" + "2"` becomes `"52"`.

## 7. `console.log("5" - 2);`

```js
console.log("5" - 2);
```

Output:

```js
3
```

- The `-` operator is used for numeric subtraction.
- JavaScript converts string `"5"` into number `5`.
- Then it calculates `5 - 2`.
- So the output is `3`.

## 8. `console.log("5" * "2");`

```js
console.log("5" * "2");
```

Output:

```js
10
```

- The `*` operator works with numbers.
- JavaScript converts `"5"` into `5`.
- JavaScript converts `"2"` into `2`.
- Then it calculates `5 * 2`.
- So the output is `10`.

## 9. `console.log("10" / "2");`

```js
console.log("10" / "2");
```

Output:

```js
5
```

- The `/` operator works with numbers.
- JavaScript converts `"10"` into `10`.
- JavaScript converts `"2"` into `2`.
- Then it calculates `10 / 2`.
- So the output is `5`.

## 10. `console.log(true + 1);`

```js
console.log(true + 1);
```

Output:

```js
2
```

- `true` is converted into number `1`.
- Then JavaScript calculates `1 + 1`.
- So the output is `2`.

## 11. `console.log(false + 10);`

```js
console.log(false + 10);
```

Output:

```js
10
```

- `false` is converted into number `0`.
- Then JavaScript calculates `0 + 10`.
- So the output is `10`.

## 12. `console.log(null + 5);`

```js
console.log(null + 5);
```

Output:

```js
5
```

- In numeric conversion, `null` becomes `0`.
- Then JavaScript calculates `0 + 5`.
- So the output is `5`.

## 13. `console.log(undefined + 5);`

```js
console.log(undefined + 5);
```

Output:

```js
NaN
```

- In numeric conversion, `undefined` becomes `NaN`.
- `NaN` means **Not a Number**.
- Any arithmetic operation with `NaN` usually gives `NaN`.
- So `undefined + 5` gives `NaN`.

## 14. `console.log(typeof NaN);`

```js
console.log(typeof NaN);
```

Output:

```js
number
```

- `NaN` means **Not a Number**.
- But in JavaScript, `NaN` still belongs to the `number` type.
- `NaN` usually happens when a numeric operation fails.
- Example:

```js
console.log(2 * "hello");
```

Output:

```js
NaN
```

- JavaScript tries to convert `"hello"` into a number.
- It cannot convert `"hello"` into a valid number.
- So the result is `NaN`.
- Interview point: `typeof NaN` returns `"number"`.

## 15. `console.log(5 == "5");`

```js
console.log(5 == "5");
```

Output:

```js
true
```

- `==` is loose equality.
- Loose equality allows type coercion.
- JavaScript converts string `"5"` into number `5`.
- Then it compares `5 == 5`.
- So the output is `true`.

## 16. `console.log(5 === "5");`

```js
console.log(5 === "5");
```

Output:

```js
false
```

- `===` is strict equality.
- Strict equality does not allow type coercion.
- `5` is a number.
- `"5"` is a string.
- The values look similar, but their types are different.
- So the output is `false`.

## 17. `console.log("" == 0);`

```js
console.log("" == 0);
```

Output:

```js
true
```

- `""` is an empty string.
- With `==`, JavaScript converts the empty string into number `0`.
- Then it compares `0 == 0`.
- So the output is `true`.

## 18. `console.log(true == "1");`

```js
console.log(true == "1");
```

Output:

```js
true
```

- `true` becomes number `1`.
- String `"1"` also becomes number `1`.
- Then JavaScript compares `1 == 1`.
- So the output is `true`.

## 19. `console.log([] + []);`

```js
console.log([] + []);
```

Output:

```js
""
```

- `[]` is an empty array.
- When an array is converted to a string, an empty array becomes an empty string `""`.
- So `[] + []` becomes `"" + ""`.
- The final result is an empty string.

Detailed explanation:

The `+` operator in JavaScript can do two things:

```txt
number + number -> addition
string + something -> string concatenation
```

Here, both values are arrays:

```js
[] + []
```

So JavaScript first tries to convert both arrays into primitive values.

An empty array becomes an empty string:

```js
[].toString(); // ""
```

So this:

```js
[] + []
```

becomes:

```js
"" + ""
```

Then JavaScript joins both strings:

```js
"" + ""; // ""
```

Step by step:

```txt
[] + []
-> [].toString() + [].toString()
-> "" + ""
-> ""
```

More examples:

```js
console.log([1, 2] + [3, 4]); // "1,23,4"
```

Why?

```txt
[1, 2].toString() -> "1,2"
[3, 4].toString() -> "3,4"
"1,2" + "3,4" -> "1,23,4"
```

Another example:

```js
console.log([10] + [20]); // "1020"
```

Why?

```txt
[10].toString() -> "10"
[20].toString() -> "20"
"10" + "20" -> "1020"
```

Interview point:

```txt
When arrays are used with +, JavaScript converts them to strings.
An empty array becomes an empty string.
```

## 20. `console.log([] + {});`

```js
console.log([] + {});
```

Output:

```js
[object Object]
```

- `[]` becomes an empty string `""`.
- `{}` becomes string `"[object Object]"`.
- Then JavaScript joins both strings.
- So the result is `"[object Object]"`.

Important difference:

```txt
"[object Object]" -> actual string value
[object Object]   -> how that string appears in console output
```

The quotes matter.

This is a string:

```js
const value = "[object Object]";

console.log(value); // [object Object]
console.log(typeof value); // string
```

Even though the console shows:

```txt
[object Object]
```

the actual value is:

```js
"[object Object]"
```

Without quotes, this is not a valid normal JavaScript value:

```js
const value = [object Object]; // SyntaxError
```

JavaScript does not understand `[object Object]` as a string unless it is written inside quotes.

Why does console show it without quotes?

`console.log()` prints string contents without showing the quote marks.

```js
console.log("[object Object]"); // [object Object]
console.log(typeof "[object Object]"); // string
```

Object conversion example:

```js
const user = {
  name: "Asha",
};

const result = String(user);

console.log(result); // [object Object]
console.log(typeof result); // string
```

Here, `String(user)` converts the object into the string:

```js
"[object Object]"
```

Simple interview point:

```txt
When we write "[object Object]", we mean the actual string value.
When console prints it, it appears as [object Object] without quotes.
```

## 21. `console.log(({}) + []);`

```js
console.log(({}) + []);
```

Output:

```js
[object Object]
```

- `{}` is an object.
- `[]` is an array.
- The object is converted into string `"[object Object]"`.
- The empty array is converted into empty string `""`.
- So the result is `"[object Object]"`.
- Parentheses around `{}` make sure JavaScript treats it as an object expression.

## 22. `console.log([] == false);`

```js
console.log([] == false);
```

Output:

```js
true
```

- `==` allows type coercion.
- `false` becomes number `0`.
- `[]` becomes an empty string `""`.
- Empty string `""` becomes number `0`.
- So JavaScript compares `0 == 0`.
- The result is `true`.

## 23. `console.log([] == "");`

```js
console.log([] == "");
```

Output:

```js
true
```

- `[]` is an empty array.
- Empty array becomes empty string `""`.
- Then JavaScript compares `"" == ""`.
- So the output is `true`.

## 24. `console.log([] == 0);`

```js
console.log([] == 0);
```

Output:

```js
true
```

- `[]` becomes an empty string `""`.
- Empty string `""` becomes number `0`.
- Then JavaScript compares `0 == 0`.
- So the output is `true`.

## 25. `console.log(null == undefined);`

```js
console.log(null == undefined);
```

Output:

```js
true
```

- `null` means empty or no value.
- `undefined` means a value is not assigned.
- With `==`, JavaScript treats `null` and `undefined` as equal.
- So the output is `true`.

## 26. `console.log(null === undefined);`

```js
console.log(null === undefined);
```

Output:

```js
false
```

- `===` checks both value and type.
- `null` and `undefined` are different types.
- So strict equality returns `false`.

## 27. `console.log(null > 0);`

```js
console.log(null > 0);
```

Output:

```js
false
```

- In numeric comparison, `null` becomes `0`.
- Then JavaScript checks `0 > 0`.
- `0` is not greater than `0`.
- So the output is `false`.

## 28. `console.log(null == 0);`

```js
console.log(null == 0);
```

Output:

```js
false
```

- This is a tricky interview example.
- With `==`, `null` only equals `undefined`.
- `null` does not become `0` in this equality comparison.
- So `null == 0` is `false`.

## 29. `console.log(null >= 0);`

```js
console.log(null >= 0);
```

Output:

```js
true
```

- In comparison operations like `>=`, `null` becomes number `0`.
- Then JavaScript checks `0 >= 0`.
- This is true.
- So the output is `true`.

## 30. `console.log(undefined > 0);`

```js
console.log(undefined > 0);
```

Output:

```js
false
```

- In numeric comparison, `undefined` becomes `NaN`.
- Any comparison with `NaN` is false.
- So the output is `false`.

## 31. `console.log(undefined == 0);`

```js
console.log(undefined == 0);
```

Output:

```js
false
```

- With `==`, `undefined` only equals `null`.
- It does not loosely equal `0`.
- So the output is `false`.

## 32. `console.log(undefined >= 0);`

```js
console.log(undefined >= 0);
```

Output:

```js
false
```

- In numeric comparison, `undefined` becomes `NaN`.
- Any comparison with `NaN` is false.
- So the output is `false`.

## 33. `console.log("0" == false);`

```js
console.log("0" == false);
```

Output:

```js
true
```

- `false` becomes number `0`.
- String `"0"` also becomes number `0`.
- Then JavaScript compares `0 == 0`.
- So the output is `true`.

Important clarification:

`"0"` does not mean false by itself.

```txt
"0" is a string.
0 is a number.
false is a boolean.
```

`"0"` changes depending on the operation.

### Case 1: Boolean Context

In boolean checks, `"0"` is truthy because it is a non-empty string.

```js
console.log(Boolean("0")); // true

if ("0") {
  console.log("runs");
}
```

Output:

```js
true
runs
```

Reason:

```txt
"0" is a non-empty string, so it is truthy.
```

### Case 2: Loose Equality with `false`

In `==`, JavaScript does type conversion.

```js
console.log("0" == false); // true
```

Step by step:

```txt
false becomes 0
"0" becomes 0
0 == 0 -> true
```

So here `"0"` becomes number `0`.

### Case 3: Strict Equality

In `===`, JavaScript does not convert types.

```js
console.log("0" === false); // false
console.log("0" === 0); // false
```

Reason:

```txt
"0" is a string
false is a boolean
0 is a number
different types -> false
```

### Case 4: Numeric Operations

With numeric operators like `-`, `*`, `/`, or comparison with a number, `"0"` becomes number `0`.

```js
console.log("0" - 0); // 0
console.log("0" * 5); // 0
console.log("0" / 2); // 0
console.log("0" > -1); // true
```

Reason:

```txt
numeric operation -> string "0" converts to number 0
```

### Case 5: Plus Operator

`+` is special. If one side is a string, it usually does string concatenation.

```js
console.log("0" + 1); // "01"
```

Here, `"0"` stays as a string.

But unary plus converts it to a number:

```js
console.log(+"0"); // 0
console.log(typeof +"0"); // number
```

Simple rule:

```txt
Boolean check:       "0" is true
Loose equality ==:   "0" may become 0
Strict equality ===: no conversion
Numeric operation:   "0" becomes 0
String + operation:  "0" stays string
```

Best interview answer:

```txt
"0" is truthy because it is a non-empty string. But in numeric conversion or loose equality, it can become number 0. That is why "0" ? true : false gives true, but "0" == false also gives true.
```

## 34. `console.log("0" ? true : false);`

```js
console.log("0" ? true : false);
```

Output:

```js
true
```

- `"0"` is a non-empty string.
- All non-empty strings are truthy in JavaScript.
- The ternary condition is truthy.
- So it returns `true`.
- This is different from `"0" == false`, because this example checks truthy or falsy value directly.

## 35. `console.log("2" > "03");`

```js
console.log("2" > "03");
```

Output:

```js
true
```

- Both values are strings.
- When both sides of `>` are strings, JavaScript compares them as strings.
- It does not convert them into numbers.
- JavaScript compares character by character from left to right.
- First it compares `"2"` with `"0"`.
- `"2"` is greater than `"0"`.
- So the output is `true`.

Interview point:

```js
"2" > "03" // true, because string comparison
2 > 3      // false, because number comparison
```

## 36. `console.log("100" > "30");`

```js
console.log("100" > "30");
```

Output:

```js
false
```

- Both values are strings.
- So JavaScript compares them as strings, not numbers.
- It starts with the first character of each string.
- It compares `"1"` with `"3"`.
- `"1"` is smaller than `"3"`.
- JavaScript stops there and returns `false`.

Interview point:

```js
"100" > "30" // false, because string comparison
100 > 30     // true, because number comparison
```

## 37. `console.log("2" > 3);`

```js
console.log("2" > 3);
```

Output:

```js
false
```

- Here one value is a string and one value is a number.
- In this case, JavaScript converts the string into a number.
- `"2"` becomes `2`.
- Then JavaScript checks `2 > 3`.
- This is false.
- So the output is `false`.

## 38. `console.log("100" > 30);`

```js
console.log("100" > 30);
```

Output:

```js
true
```

- Here one value is a string and one value is a number.
- JavaScript converts string `"100"` into number `100`.
- Then JavaScript checks `100 > 30`.
- This is true.
- So the output is `true`.

## 39. `console.log("apple" > "banana");`

```js
console.log("apple" > "banana");
```

Output:

```js
false
```

- Both values are strings.
- JavaScript compares them character by character.
- First it compares `"a"` with `"b"`.
- `"a"` comes before `"b"`.
- So `"apple"` is smaller than `"banana"`.
- The output is `false`.

## 40. `console.log("A" == "a");`

```js
console.log("A" == "a");
```

Output:

```js
false
```

- Both values are strings.
- JavaScript string comparison is case-sensitive.
- Capital `"A"` and small `"a"` are different characters.
- So `"A" == "a"` returns `false`.
- This is not type coercion because both values already have the same type.

## 41. `console.log("A".charCodeAt(0));`

```js
console.log("A".charCodeAt(0));
```

Output:

```js
65
```

- `charCodeAt(0)` returns the character code of the first character.
- Here the first character is `"A"`.
- The character code of capital `"A"` is `65`.
- In interviews, people may call this ASCII value.
- In JavaScript, it is more accurate to say character code or Unicode/UTF-16 code.

## 42. `console.log("a".charCodeAt(0));`

```js
console.log("a".charCodeAt(0));
```

Output:

```js
97
```

- The first character is small `"a"`.
- The character code of small `"a"` is `97`.
- This is different from capital `"A"`, which is `65`.
- That is why `"A"` and `"a"` are not equal.

## 43. `console.log("a" > "A");`

```js
console.log("a" > "A");
```

Output:

```js
true
```

- Both values are strings.
- JavaScript compares their character codes.
- `"a"` has character code `97`.
- `"A"` has character code `65`.
- `97 > 65` is true.
- So `"a" > "A"` returns `true`.

Important string comparison rule:

JavaScript does not convert the whole string into one ASCII number.

It compares strings character by character from left to right.

In interviews, people may say ASCII value, but in JavaScript it is more accurate to say Unicode or UTF-16 character code.

For normal English letters, the values match common ASCII values:

```js
console.log("A".charCodeAt(0)); // 65
console.log("a".charCodeAt(0)); // 97
```

So this:

```js
console.log("a" > "A");
```

becomes:

```txt
"a" code is 97
"A" code is 65
97 > 65 -> true
```

For multiple characters, JavaScript checks one character at a time.

Example:

```js
console.log("apple" > "banana"); // false
```

Step by step:

```txt
"a" vs "b"
97 vs 98
97 > 98 -> false
```

It stops there. It does not check the remaining characters because the first character already decides the result.

Another example:

```js
console.log("cat" > "car"); // true
```

Step by step:

```txt
"c" vs "c" -> same
"a" vs "a" -> same
"t" vs "r" -> compare

"t" code is 116
"r" code is 114

116 > 114 -> true
```

So:

```js
"cat" > "car"; // true
```

If all compared characters are same but one string ends first, the shorter string is smaller.

Example:

```js
console.log("TO" > "TOO"); // false
```

Step by step:

```txt
"T" vs "T" -> same
"O" vs "O" -> same
first string ended
shorter string is smaller
```

Quick rule:

```txt
String comparison:
1. Compare first character code.
2. If same, compare next character code.
3. Continue left to right.
4. If all same but one string is shorter, shorter string is smaller.
```

Interview answer:

```txt
JavaScript compares strings lexicographically from left to right using Unicode/UTF-16 character codes. For English letters, uppercase letters have smaller codes than lowercase letters, so "a" > "A" is true.
```

## 44. `console.log("A" > "a");`

```js
console.log("A" > "a");
```

Output:

```js
false
```

- `"A"` has character code `65`.
- `"a"` has character code `97`.
- JavaScript checks whether `65 > 97`.
- This is false.
- So `"A" > "a"` returns `false`.

## 45. `console.log("TO" == "TOO");`

```js
console.log("TO" == "TOO");
```

Output:

```js
false
```

- Both values are strings.
- JavaScript checks the complete string value.
- `"TO"` has 2 characters.
- `"TOO"` has 3 characters.
- They are not exactly the same.
- So the output is `false`.
- No type coercion happens here because both values are already strings.

## 46. `console.log("TOOL" == "TOO");`

```js
console.log("TOOL" == "TOO");
```

Output:

```js
false
```

- Both values are strings.
- `"TOOL"` starts with `"TOO"`, but it has one extra character: `"L"`.
- For equality, the full string must match exactly.
- `"TOOL"` and `"TOO"` are not exactly the same.
- So the output is `false`.

## 47. `console.log("TO" > "TOO");`

```js
console.log("TO" > "TOO");
```

Output:

```js
false
```

- Both values are strings.
- JavaScript compares them character by character.
- `"T"` and `"T"` are same.
- `"O"` and `"O"` are same.
- After that, `"TO"` ends, but `"TOO"` still has one more character.
- When the starting characters are the same, the shorter string is considered smaller.
- So `"TO" > "TOO"` is `false`.

## 48. `console.log("TOOL" > "TOO");`

```js
console.log("TOOL" > "TOO");
```

Output:

```js
true
```

- Both values are strings.
- JavaScript compares them from left to right.
- `"T"` and `"T"` are same.
- `"O"` and `"O"` are same.
- `"O"` and `"O"` are same.
- After that, `"TOO"` ends, but `"TOOL"` still has one more character: `"L"`.
- When the starting characters are the same, the longer string is considered greater.
- So `"TOOL" > "TOO"` is `true`.

## Character Code Interview Point

- JavaScript strings are case-sensitive.
- `"A"` and `"a"` are different because their character codes are different.
- `"A".charCodeAt(0)` returns `65`.
- `"a".charCodeAt(0)` returns `97`.
- For equality, JavaScript checks whether the characters are the same.
- For string comparison like `>` or `<`, JavaScript compares characters from left to right using character codes.

## String Comparison Interview Point

- String vs string comparison does not perform numeric conversion.
- JavaScript compares strings character by character.
- String vs number comparison usually converts the string into a number.
- This is why `"100" > "30"` is `false`, but `"100" > 30` is `true`.

## Interview Summary

- Type coercion means JavaScript automatically changes one type into another.
- `+` with a string usually converts values into strings.
- `-`, `*`, `/`, `<`, `>`, `>=`, and `<=` usually convert values into numbers.
- `true` becomes `1`.
- `false` becomes `0`.
- `null` becomes `0` in numeric comparison.
- `undefined` becomes `NaN` in numeric conversion.
- Empty array `[]` often becomes empty string `""`.
- Object `{}` often becomes `"[object Object]"`.
- Prefer `===` in real code to avoid confusing type coercion bugs.
