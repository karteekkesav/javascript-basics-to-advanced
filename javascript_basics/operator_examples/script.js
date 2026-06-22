/* OR operator (||)
   Returns the first truthy value. If all values are falsy, returns the last value. */
console.log(true || false); // true - true is already truthy, so OR stops there.
console.log(10 || 0); // 10 - 10 is truthy, so 0 is not checked.
console.log("" || 0 || 5); // 5 - "" and 0 are falsy, so the first truthy value is 5.
console.log(false || 0 || undefined || "" || null); // null - all values are falsy, so OR returns the last value.
console.log("guest" || "admin"); // guest - the first string is truthy.
console.log(Boolean("")); // false - empty string has no characters.
console.log(Boolean(" ")); // true - space is one character.
console.log(Boolean("0")); // true - "0" is a non-empty string.
console.log(Boolean("false")); // true - "false" is also a non-empty string.
console.log(Boolean(undefined)); // false - undefined means missing or not assigned.
console.log(Boolean(null)); // false - null means intentionally empty.
console.log(Boolean(false)); // false - actual boolean false.
console.log(Boolean(0)); // false - number zero.
console.log(Boolean(-0)); // false - negative zero.
console.log(Boolean(0n)); // false - BigInt zero.
console.log(Boolean(NaN)); // false - invalid number.
console.log(Boolean(true)); // true - actual boolean true.
console.log(Boolean(1)); // true - non-zero number.
console.log(Boolean(-1)); // true - non-zero number.
console.log(Boolean("hello")); // true - non-empty string.
console.log(Boolean([])); // true - arrays are objects.
console.log(Boolean({})); // true - objects are truthy.

/* AND operator (&&)
   Returns the first falsy value. If all values are truthy, returns the last value. */
console.log(false && true); // false - false is falsy, so AND stops there.
console.log(10 && 0); // 0 - 10 is truthy, then 0 is the first falsy value.
console.log("hello" && 100 && true); // true - all values are truthy, so AND returns the last value.
console.log("hello" && 5 && undefined && 0); // undefined - undefined is the first falsy value.
console.log("user" && "profile"); // profile - both values are truthy, so the last value is returned.

/* NOT operator (!)
   Converts a value to boolean and reverses it. Double NOT (!!) converts to a real boolean. */
console.log(!100); // false - 100 is truthy, and NOT reverses it.
console.log(!!100); // true - double NOT converts the truthy number 100 to boolean true.
console.log(!""); // true - empty string is falsy, and NOT reverses it.

/* Nullish coalescing operator (??)
   Returns the right value only when the left value is null or undefined. */
console.log(null ?? "default"); // default - null is nullish.
console.log(undefined ?? "default"); // default - undefined is nullish.
console.log(0 ?? "default"); // 0 - 0 is falsy, but it is not null or undefined.
console.log("" ?? "default"); // "" - empty string is falsy, but it is not null or undefined.

/* Equality operators */
console.log(5 == "5"); // true - loose equality converts "5" to number 5 before comparing.
console.log(5 === "5"); // false - strict equality checks value and type.
console.log(null == undefined); // true - loose equality treats null and undefined as equal.
console.log(null === undefined); // false - their types are different.
console.log(NaN === NaN); // false - NaN is never equal to itself.
console.log(Object.is(NaN, NaN)); // true - Object.is can compare NaN correctly.
console.log(null == 0); // false - null is only loosely equal to undefined.
console.log(null == false); // false - null is not loosely equal to false.
console.log(undefined == 0); // false - undefined is only loosely equal to null.
console.log(undefined == false); // false - undefined is not loosely equal to false.
console.log(Number("abc")); // NaN - invalid number conversion.
console.log(0 / 0); // NaN - invalid numeric result.
console.log(Math.sqrt(-1)); // NaN - invalid square root for normal numbers.
console.log("hello" * 2); // NaN - invalid numeric operation.
console.log(typeof NaN); // number - NaN is an invalid number value.
console.log(Number.isNaN(NaN)); // true - value is actually NaN.
console.log(Number.isNaN("abc")); // false - no conversion is done.
console.log(Number.isNaN(Number("abc"))); // true - Number("abc") becomes NaN.
console.log(isNaN("abc")); // true - global isNaN converts before checking.

/* Comparison operators */
console.log(10 > 5); // true - 10 is greater than 5.
console.log("10" > 5); // true - "10" is converted to number 10.
console.log("apple" > "banana"); // false - strings are compared alphabetically by character order.
console.log(2 < 3 < 4); // true - 2 < 3 becomes true, then true is converted to 1, so 1 < 4 is true.
console.log(4 > 3 > 2); // false - 4 > 3 becomes true, then true is converted to 1, so 1 > 2 is false.
console.log("20" > 10); // true - "20" converts to number 20.
console.log("5" < 10); // true - "5" converts to number 5.
console.log("10" >= 10); // true - "10" converts to number 10.
console.log("3" <= 2); // false - "3" converts to number 3.
console.log("10" - 2); // 8 - numeric string converts to number with -.
console.log("10" * 2); // 20 - numeric string converts to number with *.
console.log("10" / 2); // 5 - numeric string converts to number with /.
console.log("10" > "5"); // false - both are strings, so string comparison is used.
console.log(Number("10") > Number("5")); // true - manual numeric conversion.
console.log("abc" > 5); // false - "abc" becomes NaN.
console.log(NaN > 5); // false - comparisons with NaN are false.
console.log(NaN < 5); // false - comparisons with NaN are false.
console.log(NaN == 5); // false - NaN is not equal to normal numbers.
console.log("" > -1); // true - empty string converts to 0.
console.log(" " >= 0); // true - space string converts to 0.

/* Arithmetic and unary operators */
console.log(2 + 3); // 5 - numbers are added normally.
console.log("2" + 3); // 23 - + with a string performs string concatenation.
console.log("10" - 3); // 7 - - converts the string "10" to number 10.
console.log(2 ** 3); // 8 - exponentiation means 2 raised to the power of 3.
console.log(10 % 3); // 1 - modulo returns the remainder.
console.log(+"42"); // 42 - unary plus converts a numeric string to a number.

/* Increment and decrement operators */
let count = 5;
console.log(++count); // 6 - pre-increment increases first, then returns the new value.
console.log(count++); // 6 - post-increment returns the current value first, then increases.
console.log(count); // 7 - count was increased after the previous console.log.
console.log(--count); // 6 - pre-decrement decreases first, then returns the new value.
console.log(count--); // 6 - post-decrement returns the current value first, then decreases.
console.log(count); // 5 - count was decreased after the previous console.log.

/* Assignment operators */
let score = 10;
console.log((score += 5)); // 15 - same as score = score + 5.
console.log((score -= 3)); // 12 - same as score = score - 3.
console.log((score *= 2)); // 24 - same as score = score * 2.
console.log((score /= 4)); // 6 - same as score = score / 4.
console.log((score %= 4)); // 2 - same as score = score % 4.

/* Logical assignment operators */
let username = "";
username ||= "Guest";
console.log(username); // Guest - ||= assigns because empty string is falsy.

let retryCount = 0;
retryCount ??= 3;
console.log(retryCount); // 0 - ??= assigns only for null or undefined, so 0 is kept.

let isLoggedIn = true;
isLoggedIn &&= "Dashboard";
console.log(isLoggedIn); // Dashboard - &&= assigns because the current value is truthy.

/* Ternary operator */
const age = 20;
console.log(age >= 18 ? "Adult" : "Minor"); // Adult - the condition is true.

/* Optional chaining operator (?.) */
const user = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
};
console.log(user.address?.city); // Hyderabad - address exists, so city is read.
console.log(user.profile?.email); // undefined - profile does not exist, so it safely returns undefined.

/* Bitwise operators */
console.log(5 & 1); // 1 - bitwise AND compares binary 0101 and 0001.
console.log(5 | 1); // 5 - bitwise OR compares binary 0101 and 0001.
console.log(5 ^ 1); // 4 - bitwise XOR keeps bits that are different.
console.log(5 << 1); // 10 - left shift moves bits left, similar to multiplying by 2.
console.log(5 >> 1); // 2 - right shift moves bits right, similar to dividing by 2 and flooring.

/* typeof operator */
console.log(typeof "hello"); // string - text values have the string type.
console.log(typeof 100); // number - normal numbers have the number type.
console.log(typeof true); // boolean - true and false have the boolean type.
console.log(typeof undefined); // undefined - undefined has its own type.
console.log(typeof null); // object - this is a famous JavaScript bug kept for old compatibility.
console.log(typeof []); // object - arrays are special objects.
console.log(Array.isArray([])); // true - Array.isArray is the correct way to check for arrays.
