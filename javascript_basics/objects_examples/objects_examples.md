# JavaScript Object Examples

Objects are one of the most important parts of JavaScript. An object stores data in key-value pairs.

```js
const student = {
  name: "Karteek",
  age: 25,
};
```

Here, `name` and `age` are keys or properties. `"Karteek"` and `25` are values.

Objects are used to represent real-world data such as users, products, courses, settings, API responses, and application state.

## 1. Basic Object Literal

An object literal is the most common way to create an object.

```js
const student = {
  name: "Karteek",
  age: 25,
  isLearningJavaScript: true,
};

console.log(student.name); // Karteek
console.log(student["age"]); // 25
```

Use dot notation when the property name is known and valid as an identifier. Use bracket notation when the property name is dynamic or contains special characters.

## 2. Add, Update, and Delete Properties

Objects are mutable by default, so their properties can be changed after creation.

```js
student.city = "Hyderabad";
student.age = 26;
delete student.isLearningJavaScript;
```

Interview point: `const` prevents reassigning the variable, but it does not make the object immutable.

```js
const user = { name: "Asha" };
user.name = "Asha Rani"; // allowed
// user = {}; // not allowed
```

## 3. Dynamic Property Names

Bracket notation lets you use a variable as a property name.

```js
const keyName = "email";
const employee = {
  id: 101,
  name: "Anika",
};

employee[keyName] = "anika@example.com";
```

This creates `employee.email`.

## 4. Object Methods and `this`

When a function is stored inside an object, it is called a method.

```js
const bankAccount = {
  owner: "Ravi",
  balance: 5000,
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },
};

console.log(bankAccount.deposit(1500)); // 6500
```

Inside `deposit`, `this` refers to the object that called the method.

Interview point: arrow functions do not create their own `this`, so avoid arrow functions for object methods when you need `this`.

```js
const user = {
  name: "Meera",
  sayName: () => {
    console.log(this.name);
  },
};
```

The arrow function above does not get `this` from `user`.

You may expect this to print `"Meera"`, but it usually prints `undefined`.

```js
const user = {
  name: "Meera",
  sayName: () => {
    console.log(this.name);
  },
};

user.sayName(); // undefined
```

Why? Arrow functions do not create their own `this`.

In a normal object method, `this` points to the object that called the method.

```js
const user = {
  name: "Meera",
  sayName() {
    console.log(this.name);
  },
};

user.sayName(); // Meera
```

Here, `user.sayName()` means `user` is calling the method. So inside `sayName`, `this` refers to `user`.

That means:

```js
this.name;
```

is the same as:

```js
user.name;
```

But with an arrow function, the function does not get `this` from `user`.

```js
const user = {
  name: "Meera",
  sayName: () => {
    console.log(this.name);
  },
};

user.sayName(); // undefined
```

The arrow function takes `this` from the surrounding scope where it was created. In this case, the surrounding scope is not the `user` object.

Important rule: arrow functions do not have their own `this`. They use `this` from the outer lexical scope.

That is why arrow functions are not good for object methods when you need `this`.

Use normal method syntax:

```js
const user = {
  name: "Meera",
  sayName() {
    console.log(this.name);
  },
};

user.sayName(); // Meera
```

Arrow functions are useful inside methods when you want to keep the outer `this`.

```js
const user = {
  name: "Meera",
  hobbies: ["reading", "coding"],

  showHobbies() {
    this.hobbies.forEach((hobby) => {
      console.log(this.name, hobby);
    });
  },
};

user.showHobbies();
```

Output:

```js
Meera reading
Meera coding
```

Here, the arrow function inside `forEach` uses `this` from `showHobbies()`. Since `showHobbies()` is a normal method, its `this` is `user`.

Interview answer: arrow functions do not create their own `this`. They capture `this` from the surrounding lexical scope. Avoid arrow functions as object methods when you need `this` to refer to the object. Use normal method syntax instead.

## 5. Nested Objects

Objects can contain other objects.

```js
const user = {
  name: "Meera",
  address: {
    city: "Bengaluru",
    pinCode: 560001,
  },
};

console.log(user.address.city); // Bengaluru
```

When reading deeply nested data, optional chaining helps avoid errors.

```js
console.log(user.profile?.github); // undefined
```

Without `?.`, JavaScript would throw an error if `profile` does not exist.

## 6. Shorthand and Computed Properties

If a variable name and property name are the same, you can use shorthand syntax.

```js
const productName = "Laptop";
const price = 55000;

const product = {
  productName,
  price,
};
```

Computed property names let you create a key using an expression.

```js
const field = "stock";

const product = {
  [field]: 12,
};
```

This creates `{ stock: 12 }`.

Here:

```js
[field]
```

means:

```txt
Use the value inside the variable field as the property name.
```

Since:

```js
const field = "stock";
```

`field` contains:

```js
"stock"
```

this object:

```js
const product = {
  [field]: 12,
};
```

becomes:

```js
const product = {
  stock: 12,
};
```

So:

```js
console.log(product.stock); // 12
```

Without square brackets, it behaves differently.

```js
const field = "stock";

const product = {
  field: 12,
};
```

This creates:

```js
{
  field: 12
}
```

It does not create:

```js
{
  stock: 12
}
```

because without brackets, JavaScript uses the literal property name `"field"`.

Difference:

```js
const product1 = {
  field: 12,
};

const product2 = {
  [field]: 12,
};

console.log(product1); // { field: 12 }
console.log(product2); // { stock: 12 }
```

Real-time use case:

```js
const selectedFilter = "category";

const filters = {
  [selectedFilter]: "electronics",
};

console.log(filters); // { category: "electronics" }
```

Another example:

```js
function createProductField(key, value) {
  return {
    [key]: value,
  };
}

console.log(createProductField("price", 500)); // { price: 500 }
console.log(createProductField("stock", 12)); // { stock: 12 }
```

Interview answer:

```txt
Computed property names allow us to use a variable or expression as an object key. We use square brackets inside the object literal to evaluate the variable and use its value as the property name.
```

## 7. Object Destructuring

Destructuring extracts properties into variables.

Instead of writing:

```js
const title = course.title;
const level = course.level;
```

you can write:

```js
const course = {
  title: "JavaScript",
  duration: "30 days",
  level: "Beginner",
};

const { title, level, duration: courseDuration } = course;

console.log(title); // JavaScript
console.log(level); // Beginner
console.log(courseDuration); // 30 days
```

Here, `title` and `level` match property names. This means:

```js
const title = course.title;
const level = course.level;
```

`duration: courseDuration` means read the `duration` property and store it in a variable named `courseDuration`.

```js
const { duration: courseDuration } = course;
```

This means:

```js
const courseDuration = course.duration;
```

Important: it does not create a variable called `duration`.

Default values are also possible.

```js
const { rating = 5 } = course;
console.log(rating); // 5
```

This is possible because destructuring can provide a default value.

Here, `course` does not have a `rating` property. So normally:

```js
console.log(course.rating); // undefined
```

When JavaScript sees this:

```js
const { rating = 5 } = course;
```

it means:

```txt
Try to read course.rating.
If course.rating is undefined, use 5 as the default value.
Create a variable named rating.
```

Think of it like:

```js
const rating = course.rating === undefined ? 5 : course.rating;
```

Since `course.rating` is `undefined`, JavaScript uses the default value `5`.

If the property exists, the default value is ignored.

```js
const { duration = "Not provided" } = course;
console.log(duration); // 30 days
```

If the property exists with `undefined`, the default value is still used.

```js
const courseWithUndefinedRating = {
  rating: undefined,
};

const { rating = 5 } = courseWithUndefinedRating;

console.log(rating); // 5
```

Default value is used only when the property is missing or its value is `undefined`.

It is not used for `null`, `0`, `false`, or an empty string.

```js
const courseWithNullRating = {
  rating: null,
};

const { rating: nullRating = 5 } = courseWithNullRating;

console.log(nullRating); // null
```

```js
const courseWithZeroRating = {
  rating: 0,
};

const { rating: zeroRating = 5 } = courseWithZeroRating;

console.log(zeroRating); // 0
```

Simple rule: default value in destructuring is used only when the property is missing or its value is `undefined`.

### Nested Object Destructuring

Nested destructuring reads values from an object inside another object.

```js
const user = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
    pinCode: 500001,
  },
};

const {
  address: { city, pinCode },
} = user;

console.log(city); // Hyderabad
console.log(pinCode); // 500001
```

Structure:

```txt
user
├── name: "Karteek"
└── address
    ├── city: "Hyderabad"
    └── pinCode: 500001
```

Without destructuring, you would write:

```js
const city = user.address.city;
const pinCode = user.address.pinCode;
```

Nested destructuring is a shortcut for the same thing.

```js
const {
  address: { city, pinCode },
} = user;
```

This means:

```txt
Go to user.address.
From address, take city and pinCode.
Create variables named city and pinCode.
```

Important: this does not create a variable called `address`. It only uses `address` as the path to reach `city` and `pinCode`.

If you also want the full `address` object, write:

```js
const {
  address,
  address: { city, pinCode },
} = user;

console.log(address); // { city: "Hyderabad", pinCode: 500001 }
console.log(city); // Hyderabad
console.log(pinCode); // 500001
```

### Function Parameter Destructuring

Function parameter destructuring is common in React and API code.

```js
function printUser({ name, role }) {
  console.log(name);
  console.log(role);
}

const employee = {
  name: "Asha",
  role: "Frontend Developer",
};

printUser(employee);
// Asha
// Frontend Developer
```

This is a shortcut for:

```js
function printUser(user) {
  console.log(user.name);
  console.log(user.role);
}
```

### Rest Object

You can collect remaining properties using `...rest`.

```js
const profile = {
  name: "Ravi",
  age: 25,
  city: "Pune",
};

const { name, ...otherDetails } = profile;

console.log(name); // Ravi
console.log(otherDetails); // { age: 25, city: "Pune" }
```

Interview answer: object destructuring extracts object properties into variables. We can also rename variables, provide default values, destructure nested objects, destructure function parameters, and collect remaining properties using rest syntax.

## 8. `Object.keys`, `Object.values`, and `Object.entries`

These methods are useful when you need to loop through an object.

```js
const marks = {
  html: 85,
  css: 80,
  javascript: 90,
};

console.log(Object.keys(marks)); // [ "html", "css", "javascript" ]
console.log(Object.values(marks)); // [ 85, 80, 90 ]
console.log(Object.entries(marks)); // [ [ "html", 85 ], [ "css", 80 ], [ "javascript", 90 ] ]
```

Loop through both keys and values:

```js
for (const [subject, mark] of Object.entries(marks)) {
  console.log(`${subject}: ${mark}`);
}
```

`Object.entries(marks)` converts the object into an array of key-value pairs.

```js
[
  ["html", 85],
  ["css", 80],
  ["javascript", 90]
]
```

Each item is a small array:

```js
["html", 85]
```

Here, `"html"` is the key and `85` is the value.

This part loops through each small array and destructures it:

```js
for (const [subject, mark] of Object.entries(marks))
```

First loop:

```js
[subject, mark] = ["html", 85];
```

So:

```js
subject = "html";
mark = 85;
```

Then:

```js
console.log(`${subject}: ${mark}`);
```

prints:

```js
html: 85
```

Final output:

```js
html: 85
css: 80
javascript: 90
```

Without destructuring, you would write:

```js
for (const entry of Object.entries(marks)) {
  const subject = entry[0];
  const mark = entry[1];

  console.log(`${subject}: ${mark}`);
}
```

So `for (const [subject, mark] of Object.entries(marks))` is a shorter way to read each key-value pair.

You can also use `Object.entries(marks).map()`.

```js
Object.entries(marks).map(([subject, mark]) => {
  console.log(`${subject}: ${mark}`);
});
```

Output:

```js
html: 85
css: 80
javascript: 90
```

But if you are only printing values, `for...of` or `forEach()` is usually better.

`map()` is mainly used when you want to create a new array.

```js
const result = Object.entries(marks).map(([subject, mark]) => {
  return `${subject}: ${mark}`;
});

console.log(result); // ["html: 85", "css: 80", "javascript: 90"]
```

You can also combine `filter()` and `map()` on object entries.

```js
const result = Object.entries(marks)
  .filter(([subject, mark]) => mark >= 85)
  .map(([subject, mark]) => {
    return `${subject}:${mark}`;
  });

console.log(result); // ["html:85", "javascript:90"]
```

Here, `filter()` keeps only subjects with marks greater than or equal to `85`, and `map()` converts each remaining entry into a string.

Simple rule: use `for...of` or `forEach()` when you only want to loop. Use `map()` when you want to return a new array.

## 9. Checking Property Existence

There is an important difference between checking a value and checking whether a property exists.

```js
const settings = {
  theme: "dark",
  notifications: false,
};

console.log(settings.notifications); // false
console.log("notifications" in settings); // true
console.log(Object.hasOwn(settings, "notifications")); // true
```

Interview point: do not use a simple truthy check when `false`, `0`, or `""` are valid values.

```js
if (settings.notifications) {
  // This will not run, even though the property exists.
}
```

## 10. Objects Are Compared by Reference

Objects are not compared by their contents. They are compared by memory reference.

```js
const obj1 = { id: 1 };
const obj2 = { id: 1 };
const obj3 = obj1;

console.log(obj1 === obj2); // false
console.log(obj1 === obj3); // true
```

`obj1` and `obj2` look the same, but they are two different objects. `obj3` points to the same object as `obj1`.

## 11. Shallow Copy

A shallow copy copies only the first level of an object or array.

Nested objects are still shared by reference.

The spread operator creates a shallow copy.

```js
const originalUser = {
  name: "Asha",
  address: {
    city: "Hyderabad",
  },
};

const copiedUser = { ...originalUser };

copiedUser.name = "Ravi";
copiedUser.address.city = "Pune";

console.log(originalUser.name); // Asha
console.log(originalUser.address.city); // Pune
```

Why?

`name` is a first-level property, so it is copied separately.

But `address` is a nested object. In a shallow copy, the nested object reference is shared.

Think of it like this:

```txt
originalUser.name  -> own value
copiedUser.name    -> own value

originalUser.address ─┐
                      ├── same nested object
copiedUser.address  ──┘
```

So changing:

```js
copiedUser.name = "Ravi";
```

does not affect:

```js
originalUser.name;
```

But changing:

```js
copiedUser.address.city = "Pune";
```

also affects:

```js
originalUser.address.city;
```

because both objects share the same `address`.

### Array Shallow Copy Example

```js
const users = [
  { name: "Asha", city: "Hyderabad" },
  { name: "Ravi", city: "Pune" },
];

const copiedUsers = [...users];

copiedUsers[0].city = "Bengaluru";

console.log(users[0].city); // Bengaluru
```

Why?

The array is copied, but the objects inside the array are still shared.

Correct immutable update:

```js
const updatedUsers = users.map((user, index) => {
  if (index === 0) {
    return {
      ...user,
      city: "Bengaluru",
    };
  }

  return user;
});

console.log(users[0].city); // Hyderabad
console.log(updatedUsers[0].city); // Bengaluru
```

Interview point: spread syntax and `Object.assign()` create shallow copies. This is one of the most common object-copying interview questions.

## 12. Deep Copy

A deep copy copies all nested levels also.

```js
const originalUser = {
  name: "Asha",
  address: {
    city: "Hyderabad",
  },
};

const deepCopiedUser = structuredClone(originalUser);

deepCopiedUser.address.city = "Pune";

console.log(originalUser.address.city); // Hyderabad
console.log(deepCopiedUser.address.city); // Pune
```

Here, `address` is also copied separately.

Visual:

```txt
originalUser.address   -> object 1
deepCopiedUser.address -> object 2
```

So changing one does not affect the other.

Modern better option:

```js
const copy = structuredClone(original);
```

`structuredClone()` is useful for many data types:

- Object
- Array
- Date
- Map
- Set
- String
- Number
- Boolean

But it still does not clone functions.

Interview point: `JSON.parse(JSON.stringify(obj))` is an older deep-copy trick, but it loses values such as functions, `undefined`, `Date` objects, `Map`, and `Set`.

Quick summary:

```txt
Shallow copy:
- Copies first level only
- Nested objects are shared
- Spread and Object.assign are shallow

Deep copy:
- Copies nested levels also
- Original and copy are fully separate
- structuredClone is the modern option for many normal data structures
```

Best interview answer:

```txt
A shallow copy copies only the first level of an object or array. Nested objects are still shared by reference. A deep copy copies nested objects also, so changes in the copy do not affect the original. Spread syntax and Object.assign create shallow copies. structuredClone can create deep copies for many normal data structures, while JSON.parse(JSON.stringify()) is an older method with limitations.
```

### JSON Deep Copy

`JSON.parse(JSON.stringify(obj))` can deep copy simple objects.

```js
const jsonOriginal = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
};

const jsonCopy = JSON.parse(JSON.stringify(jsonOriginal));

jsonCopy.address.city = "Bangalore";

console.log(jsonOriginal.address.city); // Hyderabad
console.log(jsonCopy.address.city); // Bangalore
```

It works by first converting the object into a JSON string:

```js
JSON.stringify(jsonOriginal);
// '{"name":"Karteek","address":{"city":"Hyderabad"}}'
```

Then it converts that JSON string back into a new object:

```js
JSON.parse(...)
```

The problem is that JSON supports only JSON-safe data.

It does not properly support:

- functions
- `undefined`
- `Date`
- `Map`
- `Set`
- `Symbol`
- `Infinity`
- `NaN`

Example with a function and `undefined`:

```js
const original = {
  name: "Karteek",
  age: undefined,
  greet() {
    return "Hello";
  },
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy); // { name: "Karteek" }
```

`age` is removed because it is `undefined`. `greet` is removed because functions cannot be stored in JSON.

Example with `Date`:

```js
const original = {
  createdAt: new Date("2026-06-08"),
};

const copy = JSON.parse(JSON.stringify(original));

console.log(original.createdAt instanceof Date); // true
console.log(copy.createdAt instanceof Date); // false
console.log(copy.createdAt); // "2026-06-08T00:00:00.000Z"
```

The `Date` becomes a string, not a real `Date` object.

Example with `Map` and `Set`:

```js
const original = {
  skills: new Set(["JS", "React"]),
  scores: new Map([["js", 90]]),
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy); // { skills: {}, scores: {} }
```

Modern better option:

```js
const original = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
  createdAt: new Date("2026-06-08"),
};

const copy = structuredClone(original);

copy.address.city = "Bangalore";

console.log(original.address.city); // Hyderabad
console.log(copy.address.city); // Bangalore
console.log(copy.createdAt instanceof Date); // true
```

Interview answer: `JSON.parse(JSON.stringify(obj))` can deep copy simple objects, but it loses non-JSON values like functions, `undefined`, `Date`, `Map`, and `Set`. `structuredClone()` is the modern better option for many normal data structures.

## 13. Copying Functions

Functions are usually not deep-copied like normal data. A function is executable code, so `structuredClone()` and `JSON.parse(JSON.stringify(obj))` do not copy functions.

You can copy the function reference with a shallow copy:

```js
const original = {
  name: "Karteek",
  greet() {
    return "Hello";
  },
};

const copy = {
  ...original,
};

console.log(copy.greet()); // Hello
console.log(original.greet === copy.greet); // true
```

The function itself is not cloned. Both `original.greet` and `copy.greet` point to the same function.

That is usually okay because functions normally do not need to be cloned.

Best practical approach: deeply copy the data and then attach the function reference.

```js
const original = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
  greet() {
    return "Hello";
  },
};

const copy = structuredClone({
  name: original.name,
  address: original.address,
});

copy.greet = original.greet;

console.log(copy.greet()); // Hello
console.log(copy.greet === original.greet); // true
```

Here, nested data is deeply copied, and the function is copied by reference.

Interview answer: functions are not normally deep-copied. In real projects, copy function references using spread or manually attach the same function to the copied object.

## 14. Merging Objects

Spread syntax can merge objects.

```js
const finalConfig = {
  ...defaultConfig,
  ...userConfig,
};
```

This means:

```txt
Take all properties from defaultConfig.
Then take all properties from userConfig.
Put them into a new object called finalConfig.
```

If two objects have different properties, all properties are kept.

```js
const obj1 = {
  name: "Karteek",
};

const obj2 = {
  age: 25,
};

const result = {
  ...obj1,
  ...obj2,
};

console.log(result); // { name: "Karteek", age: 25 }
```

Because `obj1` has `name` and `obj2` has `age`, there is no conflict. Both properties are copied into the new object.

Order does not matter when keys are different:

```js
const result1 = {
  ...obj1,
  ...obj2,
};

const result2 = {
  ...obj2,
  ...obj1,
};

console.log(result1); // { name: "Karteek", age: 25 }
console.log(result2); // { age: 25, name: "Karteek" }
```

The property order may look different, but the values are the same.

If two objects have the same property, the later object wins.

```js
const result = {
  theme: "light",
  theme: "dark",
};

console.log(result.theme); // dark
```

Example:

```js
const defaultConfig = {
  theme: "light",
  pageSize: 10,
  showSidebar: true,
};

const userConfig = {
  theme: "dark",
  pageSize: 20,
};

const finalConfig = {
  ...defaultConfig,
  ...userConfig,
};

console.log(finalConfig);
// { theme: "dark", pageSize: 20, showSidebar: true }
```

Here, `theme: "dark"` replaces `theme: "light"`, and `pageSize: 20` replaces `pageSize: 10`. `showSidebar` stays because `userConfig` does not have that property.

Simple rule:

```txt
Different keys -> all properties are kept.
Same keys -> later object overwrites earlier object.
```

## 15. `Object.freeze`

`Object.freeze` prevents adding, deleting, or changing top-level properties.

```js
const appConstants = Object.freeze({
  appName: "Interview Prep",
  version: "1.0.0",
});
```

Interview point: `Object.freeze` is shallow.

```js
const config = Object.freeze({
  user: {
    role: "admin",
  },
});

config.user.role = "guest"; // nested object can still change
```

To freeze nested objects, you need a custom deep-freeze function.

After freezing, you cannot add a new top-level property, update an existing top-level property, or delete a top-level property.

```js
const appConstants = Object.freeze({
  appName: "Interview Prep",
  version: "1.0.0",
});

appConstants.version = "2.0.0";
appConstants.author = "Karteek";
delete appConstants.appName;

console.log(appConstants);
// { appName: "Interview Prep", version: "1.0.0" }
```

The object did not change.

You can check whether an object is frozen:

```js
console.log(Object.isFrozen(appConstants)); // true
```

In non-strict mode, JavaScript silently ignores these changes. In strict mode, it throws an error.

```js
"use strict";

const appConstants = Object.freeze({
  appName: "Interview Prep",
});

appConstants.appName = "New App"; // TypeError
```

The important interview point is that `Object.freeze()` is shallow. It freezes only the first level.

```js
const config = Object.freeze({
  user: {
    role: "admin",
  },
});

config.user.role = "guest";

console.log(config.user.role); // guest
```

Why did this change? Because only the top-level `config` object is frozen.

This is not allowed:

```js
config.user = { role: "guest" };
```

But the nested object itself is still not frozen:

```js
config.user.role = "guest";
```

Think of it like this:

```txt
config is frozen
config.user points to a nested object
nested object is not frozen
so nested object can still change
```

Another example:

```js
const settings = Object.freeze({
  theme: "dark",
  preferences: {
    language: "en",
    notifications: true,
  },
});

settings.theme = "light"; // ignored or TypeError in strict mode
settings.preferences.language = "te"; // works

console.log(settings.theme); // dark
console.log(settings.preferences.language); // te
```

To freeze nested objects also, you need deep freeze.

```js
function deepFreeze(obj) {
  Object.freeze(obj);

  for (const key of Object.keys(obj)) {
    const value = obj[key];

    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      deepFreeze(value);
    }
  }

  return obj;
}

const frozenConfig = deepFreeze({
  user: {
    role: "admin",
  },
});

frozenConfig.user.role = "guest";

console.log(frozenConfig.user.role); // admin
```

`deepFreeze()` freezes the current object and all nested objects inside it.

Normal `Object.freeze()` is shallow:

```js
const config = Object.freeze({
  user: {
    role: "admin",
  },
});

config.user.role = "guest";

console.log(config.user.role); // guest
```

The top-level object is frozen, but the nested `user` object is still changeable.

`deepFreeze()` fixes that by freezing each nested object too.

This line freezes the current object:

```js
Object.freeze(obj);
```

`obj` means the object currently passed into the function.

For this object:

```js
const config = {
  appName: "Interview Prep",
  user: {
    role: "admin",
  },
};
```

the first call freezes the top-level object:

```js
{
  appName: "Interview Prep",
  user: { role: "admin" }
}
```

That means these top-level changes are not allowed:

```js
config.newProp = "test"; // ignored or TypeError in strict mode
delete config.user; // ignored or TypeError in strict mode
config.user = {}; // ignored or TypeError in strict mode
```

But `Object.freeze(obj)` only freezes the current object. Nested objects still need to be frozen separately. That is why `deepFreeze()` loops through the keys and calls itself again for nested objects.

Then this loop reads all top-level keys:

```js
for (const key of Object.keys(obj)) {
```

For `config`, `Object.keys(obj)` gives:

```js
["appName", "user"]
```

This line gets the value of each key:

```js
const value = obj[key];
```

This line only reads from the object. It does not modify the object.

`obj[key]` means read the value for the current key.

For `appName`:

```js
value = "Interview Prep";
```

For `user`:

```js
value = { role: "admin" };
```

Even though we use `const`, this is allowed because each loop iteration creates a new local `value` variable.

Example:

```js
for (const key of Object.keys(obj)) {
  const value = obj[key];
}
```

First loop:

```js
key = "appName";
const value = obj["appName"]; // "Interview Prep"
```

Second loop:

```js
key = "user";
const value = obj["user"]; // { role: "admin" }
```

Think of each loop iteration as its own block:

```js
{
  const value = "Interview Prep";
}

{
  const value = { role: "admin" };
}
```

What is not allowed is reassigning the same `const` variable:

```js
const value = "Karteek";
value = "Ravi"; // TypeError
```

This condition checks whether the value is another object that still needs freezing:

```js
if (value && typeof value === "object" && !Object.isFrozen(value)) {
```

Breakdown:

```js
value
```

checks that the value is not `null` or `undefined`. This matters because `typeof null` is `"object"`.

```js
typeof value === "object"
```

checks whether the value is an object. Nested objects and arrays both match this condition.

```js
!Object.isFrozen(value)
```

checks that the nested object is not already frozen.

If all conditions are true, this line runs:

```js
deepFreeze(value);
```

This is recursion. The function calls itself for the nested object.

For a deeper object:

```js
const config = {
  user: {
    role: "admin",
    permissions: {
      canEdit: true,
    },
  },
};
```

the flow is:

```txt
deepFreeze(config)
  freezes config
  finds user object
  deepFreeze(user)
    freezes user
    finds permissions object
    deepFreeze(permissions)
      freezes permissions
```

Finally:

```js
return obj;
```

returns the same object after freezing it.

Example:

```js
const config = deepFreeze({
  user: {
    role: "admin",
    permissions: {
      canEdit: true,
    },
  },
});

config.user.role = "guest";
config.user.permissions.canEdit = false;

console.log(config.user.role); // admin
console.log(config.user.permissions.canEdit); // true
```

In non-strict mode, changes fail silently. In strict mode, JavaScript throws a `TypeError`.

Interview answer: `deepFreeze()` first freezes the current object, then loops through its keys. If any value is another object and is not already frozen, it recursively freezes that value too. This makes nested objects immutable as well.

Interview answer: `Object.freeze()` prevents adding, deleting, or updating top-level properties. But it is shallow, so nested objects can still be changed unless we freeze them separately or use a custom `deepFreeze()` function.

## 16. Property Descriptors

Every object property has hidden settings called descriptors.

Normally, we create a property like this:

```js
const profile = {};

profile.id = 1001;
```

JavaScript internally stores extra settings for that property:

```txt
Can this value be changed?
Can this property appear in Object.keys()?
Can this property be deleted?
```

You can control those settings using `Object.defineProperty()`.

```js
Object.defineProperty(profile, "id", {
  value: 1001,
  writable: false,
  enumerable: true,
  configurable: false,
});
```

This creates a property named `id`.

```js
console.log(profile.id); // 1001
```

Important descriptor options:

- `value`: the property value.
- `writable`: whether the value can be changed.
- `enumerable`: whether the property appears in loops and `Object.keys`.
- `configurable`: whether the property can be deleted or reconfigured.

### `value`

```js
value: 1001
```

This is the actual value of the property.

```js
console.log(profile.id); // 1001
```

### `writable`

```js
writable: false
```

This means the value cannot be changed.

```js
profile.id = 2002;

console.log(profile.id); // 1001
```

In non-strict mode, JavaScript silently ignores the change. In strict mode, it throws a `TypeError`.

### `enumerable`

```js
enumerable: true
```

This means the property appears when looping or using `Object.keys()`.

```js
console.log(Object.keys(profile)); // ["id"]
```

If it is `false`, the property still exists, but it does not appear in `Object.keys()`.

```js
Object.defineProperty(profile, "secret", {
  value: "hidden",
  enumerable: false,
});

console.log(profile.secret); // hidden
console.log(Object.keys(profile)); // ["id"]
```

### `configurable`

```js
configurable: false
```

This means the property cannot be deleted or reconfigured.

```js
delete profile.id;

console.log(profile.id); // 1001
```

You also cannot redefine its descriptor later.

```js
Object.defineProperty(profile, "id", {
  configurable: true,
}); // TypeError
```

Full example:

```js
const profile = {};

Object.defineProperty(profile, "id", {
  value: 1001,
  writable: false,
  enumerable: true,
  configurable: false,
});

profile.id = 2002;
delete profile.id;

console.log(profile.id); // 1001
console.log(Object.keys(profile)); // ["id"]
console.log(Object.getOwnPropertyDescriptor(profile, "id"));
```

Output:

```js
{
  value: 1001,
  writable: false,
  enumerable: true,
  configurable: false
}
```

Another example with a hidden property:

```js
const user = {
  name: "Karteek",
};

Object.defineProperty(user, "password", {
  value: "secret123",
  enumerable: false,
});

console.log(user.password); // secret123
console.log(Object.keys(user)); // ["name"]
```

Interview answer: a property descriptor controls how an object property behaves. `value` stores the property value, `writable` controls whether it can be changed, `enumerable` controls whether it appears in `Object.keys()` or loops, and `configurable` controls whether it can be deleted or reconfigured.

This topic appears in harder JavaScript interviews because it explains how object properties really behave.

## 17. Prototype Lookup

Objects can inherit properties from another object through the prototype chain.

```js
const animal = {
  eats: true,
  walk() {
    return "Animal is walking";
  },
};

const dog = Object.create(animal);
dog.name = "Bruno";

console.log(dog.name); // Bruno
console.log(dog.eats); // true
```

`name` is an own property of `dog`. `eats` is inherited from `animal`.

```js
console.log(Object.hasOwn(dog, "eats")); // false
```

Interview point: when JavaScript cannot find a property on the object itself, it looks up the prototype chain.

## 18. Frequency Counter Pattern

Objects are often used as hash maps in interview problems.

```js
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
const fruitCount = {};

for (const fruit of fruits) {
  fruitCount[fruit] = (fruitCount[fruit] || 0) + 1;
}

console.log(fruitCount); // { apple: 3, banana: 2, orange: 1 }
```

This pattern is useful for questions like:

- Count character frequency in a string.
- Check whether two strings are anagrams.
- Find duplicate values.
- Count votes or categories.

## 19. Grouping Data with `reduce`

Grouping is a medium-to-hard object problem.

```js
const ordersByStatus = orders.reduce((groups, order) => {
  const status = order.status;
  groups[status] ??= [];
  groups[status].push(order);
  return groups;
}, {});
```

The result is an object where each key is a status and each value is an array of matching orders.

Example shape:

```js
{
  delivered: [
    { id: 1, status: "delivered", total: 1200 },
    { id: 3, status: "delivered", total: 1500 }
  ],
  pending: [
    { id: 2, status: "pending", total: 900 }
  ]
}
```

## 20. `Object.fromEntries`

`Object.fromEntries` converts key-value pairs into an object.

```js
const queryEntries = [
  ["search", "javascript"],
  ["page", "1"],
  ["sort", "latest"],
];

const queryObject = Object.fromEntries(queryEntries);

console.log(queryObject);
// {
//   search: "javascript",
//   page: "1",
//   sort: "latest"
// }
```

Step by step:

```js
["search", "javascript"]
```

becomes:

```js
search: "javascript"
```

```js
["page", "1"]
```

becomes:

```js
page: "1"
```

Final object:

```js
{
  search: "javascript",
  page: "1",
  sort: "latest"
}
```

This is the opposite of `Object.entries`.

```js
Object.entries(queryObject); // object to entries
Object.fromEntries(queryEntries); // entries to object
```

`Object.entries()` converts an object to entries:

```js
const queryObject = {
  search: "javascript",
  page: "1",
  sort: "latest",
};

const entries = Object.entries(queryObject);

console.log(entries);
// [
//   ["search", "javascript"],
//   ["page", "1"],
//   ["sort", "latest"]
// ]
```

`Object.fromEntries()` converts entries back to an object:

```js
const backToObject = Object.fromEntries(entries);

console.log(backToObject);
// {
//   search: "javascript",
//   page: "1",
//   sort: "latest"
// }
```

### Transform Object Values

`Object.entries()` and `Object.fromEntries()` are useful when you want to transform object values.

```js
const prices = {
  phone: 25000,
  keyboard: 1500,
  mouse: 800,
};

const discountedEntries = Object.entries(prices).map(([item, price]) => {
  return [item, price - price * 0.1];
});

const discountedPrices = Object.fromEntries(discountedEntries);

console.log(discountedPrices);
// {
//   phone: 22500,
//   keyboard: 1350,
//   mouse: 720
// }
```

How it works:

```js
Object.entries(prices);
```

converts the object to an array:

```js
[
  ["phone", 25000],
  ["keyboard", 1500],
  ["mouse", 800]
]
```

Then `.map()` changes each value:

```txt
["phone", 25000] -> ["phone", 22500]
["keyboard", 1500] -> ["keyboard", 1350]
["mouse", 800] -> ["mouse", 720]
```

Then `Object.fromEntries(discountedEntries)` converts it back to an object.

### Filter Object Properties

This example creates a new object by removing the `password` property.

```js
const user = {
  name: "Karteek",
  password: "secret123",
  role: "admin",
};

const publicUser = Object.fromEntries(
  Object.entries(user).filter(([key]) => key !== "password")
);

console.log(publicUser);
// {
//   name: "Karteek",
//   role: "admin"
// }
```

Step by step:

```js
Object.entries(user);
```

converts the object into key-value pairs:

```js
[
  ["name", "Karteek"],
  ["password", "secret123"],
  ["role", "admin"]
]
```

This part keeps only entries whose key is not `"password"`:

```js
.filter(([key]) => key !== "password")
```

Each entry looks like this:

```js
["name", "Karteek"]
```

`([key])` takes only the first item from the entry.

```txt
["name", "Karteek"]       -> key is "name"      -> keep
["password", "secret123"] -> key is "password"  -> remove
["role", "admin"]         -> key is "role"      -> keep
```

After filtering, the array becomes:

```js
[
  ["name", "Karteek"],
  ["role", "admin"]
]
```

Then `Object.fromEntries()` converts that array back into an object.

Important point: the original `user` object is not changed.

Interview answer: `Object.fromEntries()` converts an array of key-value pairs into an object. It is commonly used with `Object.entries()` when we want to map, filter, or transform object properties and then convert them back into an object.

## 21. Immutable Update Pattern

In React, Redux, and many modern JavaScript apps, we often avoid changing the original object.

Immutable update means create a new object with updated values instead of changing the original object directly.

Example state:

```js
const state = {
  user: {
    name: "Sneha",
    points: 40,
  },
  loggedIn: true,
};
```

Bad way: direct mutation.

```js
state.user.points = state.user.points + 10;

console.log(state.user.points); // 50
```

This changes the original object. In React or Redux, this can cause bugs because the old state is lost.

Good way: immutable update.

```js
const updatedState = {
  ...state,
  user: {
    ...state.user,
    points: state.user.points + 10,
  },
};
```

Step by step:

```js
const updatedState = {
  ...state,
```

This copies top-level properties from `state`.

Then:

```js
user: {
```

replaces the `user` property with a new object.

Inside it:

```js
...state.user,
```

copies old user properties:

```js
{
  name: "Sneha",
  points: 40
}
```

Then:

```js
points: state.user.points + 10,
```

overwrites only `points`.

Final `updatedState` becomes:

```js
{
  user: {
    name: "Sneha",
    points: 50,
  },
  loggedIn: true,
}
```

Original `state` stays unchanged:

```js
console.log(state.user.points); // 40
console.log(updatedState.user.points); // 50
```

Important reference difference:

```js
console.log(state === updatedState); // false
console.log(state.user === updatedState.user); // false
```

Both the top-level `state` and nested `user` are new objects.

Unchanged values are still copied:

```js
console.log(updatedState.loggedIn); // true
console.log(updatedState.user.name); // Sneha
```

Another example: update nested city.

```js
const state = {
  user: {
    name: "Sneha",
    address: {
      city: "Hyderabad",
      pinCode: 500001,
    },
  },
  loggedIn: true,
};

const updatedState = {
  ...state,
  user: {
    ...state.user,
    address: {
      ...state.user.address,
      city: "Bangalore",
    },
  },
};

console.log(state.user.address.city); // Hyderabad
console.log(updatedState.user.address.city); // Bangalore
```

For deeply nested updates, spread every level you update:

```txt
state
user
address
city
```

So we spread:

```js
...state
...state.user
...state.user.address
```

Interview answer: immutable update means we do not modify the original object. Instead, we create a new object using spread syntax and replace only the changed part. For nested objects, we must copy every level that changes.

## Common Interview Questions

### What is the difference between an object and an array?

An object stores named properties. An array stores ordered values using numeric indexes.

```js
const user = { name: "Karteek", age: 25 };
const numbers = [10, 20, 30];
```

Use objects for structured named data. Use arrays for ordered lists.

### Why does `{}` === `{}` return false?

Each object literal creates a new object in memory.

```js
console.log({} === {}); // false
```

They look the same, but they are different references.

### What is a shallow copy?

A shallow copy copies only the first level. Nested objects are still shared.

```js
const copy = { ...original };
```

### What is a deep copy?

A deep copy copies nested objects too.

```js
const copy = structuredClone(original);
```

### What is the prototype chain?

The prototype chain is JavaScript's lookup system for inherited properties. If a property is not found on the object, JavaScript searches its prototype, then the prototype's prototype, and continues until it reaches `null`.

### When should you use `Map` instead of an object?

Use `Map` when keys are not only strings or symbols, when insertion order is important, or when you frequently add and remove entries.

```js
const map = new Map();
map.set({ id: 1 }, "object key");
```

Plain objects are excellent for structured data. `Map` is better for dictionary-like collections with dynamic keys.

## Interview Summary

- Objects store key-value pairs.
- Properties can be read with dot notation or bracket notation.
- Objects are mutable by default.
- `const` does not make an object immutable.
- Objects are compared by reference, not by content.
- Spread syntax creates a shallow copy.
- `structuredClone` can create a deep copy for many normal data structures.
- JSON deep copy works only for JSON-safe data.
- Functions are usually copied by reference, not deep-copied.
- `Object.keys`, `Object.values`, and `Object.entries` help loop through objects.
- `Object.hasOwn` checks whether a property belongs directly to the object.
- Prototypes allow objects to inherit properties.
- Frequency counters and grouping problems are common interview uses of objects.
