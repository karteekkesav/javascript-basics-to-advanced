/* Type coercion examples for interview practice */

console.log(+true); // 1 - Unary plus converts true into number 1.

console.log(typeof +true); // number - true becomes 1, and typeof 1 is "number".

console.log(!"karteek"); // false - Non-empty strings are truthy, so NOT makes it false.

console.log(!!"karteek"); // true - Double NOT converts a truthy value into true.

console.log(typeof "karteek"); // string - typeof returns the data type of the value.

console.log("5" + 2); // 52 - With +, if one value is a string, JavaScript joins them as strings.

console.log("5" - 2); // 3 - The - operator converts "5" into number 5.

console.log("5" * "2"); // 10 - The * operator converts both strings into numbers.

console.log("10" / "2"); // 5 - The / operator converts both strings into numbers.

console.log(true + 1); // 2 - true becomes 1, so 1 + 1 = 2.

console.log(false + 10); // 10 - false becomes 0, so 0 + 10 = 10.

console.log(null + 5); // 5 - null becomes 0 in numeric conversion.

console.log(undefined + 5); // NaN - undefined becomes NaN in numeric conversion.

console.log(5 == "5"); // true - == allows type coercion, so "5" becomes 5.if only "==" is there then only string to numeric conversion is happen,if "===" is there then the string to numeric conversion not happen.

console.log(5 === "5"); // false - === does not allow type coercion.if only "==" is there then only string to numeric conversion is happen,if "===" is there then the string to numeric conversion not happen.

console.log("" == 0); // true - Empty string becomes 0 with == comparison.if only "==" is there then only string to numeric conversion is happen,if "===" is there then the string to numeric conversion not happen.

console.log(true == "1"); // true - true becomes 1 and "1" also becomes 1.if only "==" is there then only string to numeric conversion is happen,if "===" is there then the string to numeric conversion not happen.

console.log([] + []); // "" - Empty arrays become empty strings, then they are joined.

console.log([] + {}); // [object Object] - [] becomes "" and {} becomes "[object Object]".

console.log({} + []); // [object Object] - Object becomes "[object Object]" and [] becomes "".

console.log([] == false); // true - [] becomes "", false becomes 0, and "" becomes 0.

console.log([] == ""); // true - [] becomes an empty string.

console.log([] == 0); // true - [] becomes "", then "" becomes 0.

console.log(null == undefined); // true - null and undefined are loosely equal.

console.log(null === undefined); // false - Their types are different.

console.log(null > 0); // false - null becomes 0, and 0 > 0 is false.

console.log(null == 0); // false - null only loosely equals undefined, not 0.

console.log(null >= 0); // true - null becomes 0, and 0 >= 0 is true.

console.log(undefined > 0); // false - undefined becomes NaN, and NaN comparisons are false.

console.log(undefined == 0); // false - undefined only loosely equals null, not 0.

console.log(undefined >= 0); // false - undefined becomes NaN, and NaN comparisons are false.

console.log("0" == false); // true - false becomes 0 and "0" becomes 0.

console.log("0" ? true : false); // true - "0" is a non-empty string, so it is truthy.

console.log("2" > "03"); // true - Both are strings, so JS compares characters: "2" is greater than "0".

console.log("100" > "30"); // false - Both are strings, so JS compares "1" with "3"; "1" is smaller.

console.log("2" > 3); // false - String "2" is converted to number 2, and 2 > 3 is false.

console.log("100" > 30); // true - String "100" is converted to number 100, and 100 > 30 is true.

console.log("apple" > "banana"); // false - String comparison checks "a" with "b"; "a" is smaller.

console.log("A" == "a"); // false - String comparison is case-sensitive; "A" and "a" are different characters.

console.log("A".charCodeAt(0)); // 65 - Character code of capital "A".

console.log("a".charCodeAt(0)); // 97 - Character code of small "a".

console.log("a" > "A"); // true - JS compares character codes; 97 is greater than 65.

console.log("A" > "a"); // false - 65 is smaller than 97.

console.log("TO" == "TOO"); // false - Both are strings, but their full values are not exactly the same.

console.log("TOOL" == "TOO"); // false - "TOOL" has an extra "L", so it is not equal to "TOO".

console.log("TO" > "TOO"); // false - First two characters are same, but the shorter string is smaller.

console.log("TOOL" > "TOO"); // true - First three characters are same, then extra "L" makes "TOOL" greater.

console.log(true + 2); //3

console.log(2 + true); //3

console.log(2 * "true"); //NaN

console.log(11 % 2); //1 (remainder)

console.log(2 * "23"); //46

console.log(2 - "23"); // - 21

console.log(1 + 2 + "hello"); //3hello(starts from left to right)

console.log("hello" + 1 + 2); //"hello12"
