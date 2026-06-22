/* Arthemetic operators */
let sum = 5;
console.log((sum += 5)); //10
console.log((sum -= 5)); //5
console.log((sum *= 5)); //25;
console.log((sum /= 5)); //0
console.log((sum %= 5)); //0

/* post & pre increment operator values */
let val = 10;
console.log(++val); //11 pre increment operator
console.log(val++); //11 post increment operator
console.log(val); //12 appear now

/* typeof operator */

console.log(typeof undefined); // undefined - undefined value has type "undefined".

console.log(typeof null); // object - This is a famous JavaScript bug kept for old compatibility.

console.log(typeof true); // boolean - Boolean values return "boolean".

console.log(typeof false); // boolean - false is also a Boolean value.

console.log(typeof 100); // number - All normal numbers return "number".

console.log(typeof 10.5); // number - Decimal numbers also return "number".

console.log(typeof NaN); // number - NaN means Not a Number, but its type is still "number".

console.log(typeof "karteek"); // string - Text values return "string".

console.log(typeof ""); // string - Empty string is also a string.

console.log(typeof 10n); // bigint - BigInt values return "bigint".

console.log(typeof Symbol("id")); // symbol - Symbol values return "symbol".

console.log(typeof []); // object - Arrays are special objects in JavaScript.

console.log(typeof {}); // object - Plain objects return "object".

console.log(typeof function () {}); // function - Functions return "function".

console.log(typeof (() => {})); // function - Arrow functions also return "function".

class Student {}
console.log(typeof Student); // function - Classes are internally treated like functions.

console.log(typeof undeclaredVariable); // undefined - typeof on an undeclared variable does not throw an error.
