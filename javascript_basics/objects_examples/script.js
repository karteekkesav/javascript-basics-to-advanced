/*
  JavaScript Object Examples
  Objects store data as key-value pairs. They are used for users, products,
  settings, API responses, maps, counters, and many interview problems.
*/

/* 1. Basic object literal */
const student = {
  name: "Karteek",
  age: 25,
  isLearningJavaScript: true,
};

console.log(student); // { name: "Karteek", age: 25, isLearningJavaScript: true }
console.log(student.name); // Karteek - dot notation reads a known property.
console.log(student["age"]); // 25 - bracket notation reads a property using a string key.

/* 2. Adding, updating, and deleting properties */
student.city = "Hyderabad";
student.age = 26;
delete student.isLearningJavaScript;

console.log(student); // { name: "Karteek", age: 26, city: "Hyderabad" }

/* 3. Bracket notation with dynamic keys */
const keyName = "email";
const employee = {
  id: 101,
  name: "Anika",
};

employee[keyName] = "anika@example.com";
console.log(employee.email); // anika@example.com

/* 4. Object methods and the this keyword */
const bankAccount = {
  owner: "Ravi",
  balance: 5000,
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },
};

console.log(bankAccount.deposit(1500)); // 6500 - this refers to bankAccount here.

const normalMethodUser = {
  name: "Meera",
  sayName() {
    console.log(this.name);
  },
};

normalMethodUser.sayName(); // Meera

const arrowMethodUser = {
  name: "Meera",
  sayName: () => {
    console.log(this.name);
  },
};

arrowMethodUser.sayName(); // undefined

const hobbiesUser = {
  name: "Meera",
  hobbies: ["reading", "coding"],

  showHobbies() {
    this.hobbies.forEach((hobby) => {
      console.log(this.name, hobby);
    });
  },
};

hobbiesUser.showHobbies();

/* 5. Nested objects */
const user = {
  name: "Meera",
  address: {
    city: "Bengaluru",
    pinCode: 560001,
  },
};

console.log(user.address.city); // Bengaluru
console.log(user.profile?.github); // undefined - optional chaining prevents an error.

/* 6. Object shorthand and computed property names */
const productName = "Laptop";
const price = 55000;
const field = "stock";

const product = {
  productName,
  price,
  [field]: 12,
};

console.log(product); // { productName: "Laptop", price: 55000, stock: 12 }

/* 7. Object destructuring */
const course = {
  title: "JavaScript",
  duration: "30 days",
  level: "Beginner",
};

const { title, level, duration: courseDuration } = course;
console.log(title); // JavaScript
console.log(level); // Beginner
console.log(courseDuration); // 30 days - renamed while destructuring.

const { rating = 5 } = course;
console.log(rating); // 5

const { duration = "Not provided" } = course;
console.log(duration); // 30 days

const courseWithUndefinedRating = {
  rating: undefined,
};

const { rating: undefinedRating = 5 } = courseWithUndefinedRating;
console.log(undefinedRating); // 5

const courseWithNullRating = {
  rating: null,
};

const { rating: nullRating = 5 } = courseWithNullRating;
console.log(nullRating); // null

const courseWithZeroRating = {
  rating: 0,
};

const { rating: zeroRating = 5 } = courseWithZeroRating;
console.log(zeroRating); // 0

const destructuringUser = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
    pinCode: 500001,
  },
};

const {
  address: { city, pinCode },
} = destructuringUser;

console.log(city); // Hyderabad
console.log(pinCode); // 500001

const {
  address,
  address: { city: userCity },
} = destructuringUser;

console.log(address); // { city: "Hyderabad", pinCode: 500001 }
console.log(userCity); // Hyderabad

function printUser({ name, role }) {
  console.log(name);
  console.log(role);
}

const employeeDetails = {
  name: "Asha",
  role: "Frontend Developer",
};

printUser(employeeDetails);
// Asha
// Frontend Developer

const profileDetails = {
  name: "Ravi",
  age: 25,
  city: "Pune",
};

const { name: profileName, ...otherDetails } = profileDetails;

console.log(profileName); // Ravi
console.log(otherDetails); // { age: 25, city: "Pune" }

/* 8. Object.keys, Object.values, and Object.entries */
const marks = {
  html: 85,
  css: 80,
  javascript: 90,
};

console.log(Object.keys(marks)); // [ "html", "css", "javascript" ]
console.log(Object.values(marks)); // [ 85, 80, 90 ]
console.log(Object.entries(marks)); // [ [ "html", 85 ], [ "css", 80 ], [ "javascript", 90 ] ]

for (const [subject, mark] of Object.entries(marks)) {
  console.log(`${subject}: ${mark}`);
}

for (const entry of Object.entries(marks)) {
  const subject = entry[0];
  const mark = entry[1];

  console.log(`${subject}: ${mark}`);
}

Object.entries(marks).map(([subject, mark]) => {
  console.log(`${subject}: ${mark}`);
});

const marksResult = Object.entries(marks).map(([subject, mark]) => {
  return `${subject}: ${mark}`;
});

console.log(marksResult); // [ "html: 85", "css: 80", "javascript: 90" ]

const highMarksResult = Object.entries(marks)
  .filter(([subject, mark]) => mark >= 85)
  .map(([subject, mark]) => {
    return `${subject}:${mark}`;
  });

console.log(highMarksResult); // [ "html:85", "javascript:90" ]

/* 9. Checking whether a property exists */
const settings = {
  theme: "dark",
  notifications: false,
};

console.log("theme" in settings); // true - checks own and inherited properties.
console.log(Object.hasOwn(settings, "notifications")); // true - checks only own properties.
console.log(settings.notifications); // false - the value exists even though it is falsy.

/* 10. Reference comparison */
const obj1 = { id: 1 };
const obj2 = { id: 1 };
const obj3 = obj1;

console.log(obj1 === obj2); // false - different objects in memory.
console.log(obj1 === obj3); // true - both variables point to the same object.

/* 11. Shallow copy with spread */
const originalUser = {
  name: "Diya",
  address: {
    city: "Pune",
  },
};

const copiedUser = { ...originalUser };
copiedUser.name = "Diya Sharma";
copiedUser.address.city = "Mumbai";

console.log(originalUser.name); // Diya - top-level property was copied.
console.log(originalUser.address.city); // Mumbai - nested object is still shared.

const usersForShallowCopy = [
  { name: "Asha", city: "Hyderabad" },
  { name: "Ravi", city: "Pune" },
];

const copiedUsersForShallowCopy = [...usersForShallowCopy];
copiedUsersForShallowCopy[0].city = "Bengaluru";

console.log(usersForShallowCopy[0].city); // Bengaluru - nested object is shared.

const updatedUsersWithoutMutation = usersForShallowCopy.map((user, index) => {
  if (index === 0) {
    return {
      ...user,
      city: "Chennai",
    };
  }

  return user;
});

console.log(usersForShallowCopy[0].city); // Bengaluru - original stays as it was.
console.log(updatedUsersWithoutMutation[0].city); // Chennai - copied object changed.

/* 12. Deep copy with structuredClone */
const deepOriginal = {
  name: "Arjun",
  skills: ["HTML", "CSS"],
  address: {
    city: "Chennai",
  },
};

const deepCopy = structuredClone(deepOriginal);
deepCopy.skills.push("JavaScript");
deepCopy.address.city = "Delhi";

console.log(deepOriginal.skills); // [ "HTML", "CSS" ]
console.log(deepOriginal.address.city); // Chennai

/* 12a. JSON deep copy limitations */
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

const jsonUnsupportedValues = {
  name: "Karteek",
  age: undefined,
  greet() {
    return "Hello";
  },
};

const jsonUnsupportedCopy = JSON.parse(JSON.stringify(jsonUnsupportedValues));
console.log(jsonUnsupportedCopy); // { name: "Karteek" }

const dateOriginal = {
  createdAt: new Date("2026-06-08"),
};

const dateJsonCopy = JSON.parse(JSON.stringify(dateOriginal));

console.log(dateOriginal.createdAt instanceof Date); // true
console.log(dateJsonCopy.createdAt instanceof Date); // false
console.log(dateJsonCopy.createdAt); // 2026-06-08T00:00:00.000Z

const mapSetOriginal = {
  skills: new Set(["JS", "React"]),
  scores: new Map([["js", 90]]),
};

const mapSetJsonCopy = JSON.parse(JSON.stringify(mapSetOriginal));
console.log(mapSetJsonCopy); // { skills: {}, scores: {} }

const structuredOriginal = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
  createdAt: new Date("2026-06-08"),
};

const structuredCopy = structuredClone(structuredOriginal);
structuredCopy.address.city = "Bangalore";

console.log(structuredOriginal.address.city); // Hyderabad
console.log(structuredCopy.address.city); // Bangalore
console.log(structuredCopy.createdAt instanceof Date); // true

/* 13. Copying functions */
const functionOriginal = {
  name: "Karteek",
  greet() {
    return "Hello";
  },
};

const functionCopy = {
  ...functionOriginal,
};

console.log(functionCopy.greet()); // Hello
console.log(functionOriginal.greet === functionCopy.greet); // true

const functionDataOriginal = {
  name: "Karteek",
  address: {
    city: "Hyderabad",
  },
  greet() {
    return "Hello";
  },
};

const functionDataCopy = structuredClone({
  name: functionDataOriginal.name,
  address: functionDataOriginal.address,
});

functionDataCopy.greet = functionDataOriginal.greet;

console.log(functionDataCopy.address.city); // Hyderabad
console.log(functionDataCopy.greet()); // Hello
console.log(functionDataCopy.greet === functionDataOriginal.greet); // true

/* 14. Merging objects */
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

console.log(finalConfig); // { theme: "dark", pageSize: 20, showSidebar: true }

const mergeObjOne = {
  name: "Karteek",
};

const mergeObjTwo = {
  age: 25,
};

const mergedDifferentKeys = {
  ...mergeObjOne,
  ...mergeObjTwo,
};

console.log(mergedDifferentKeys); // { name: "Karteek", age: 25 }

const mergedDifferentKeysReversed = {
  ...mergeObjTwo,
  ...mergeObjOne,
};

console.log(mergedDifferentKeysReversed); // { age: 25, name: "Karteek" }

const mergedSameKey = {
  name: "Karteek",
  name: "Ravi",
};

console.log(mergedSameKey.name); // Ravi

/* 15. Freezing an object */
const appConstants = Object.freeze({
  appName: "Interview Prep",
  version: "1.0.0",
});

appConstants.version = "2.0.0"; // Ignored in non-strict mode.
console.log(appConstants.version); // 1.0.0
console.log(Object.isFrozen(appConstants)); // true

appConstants.author = "Karteek";
delete appConstants.appName;

console.log(appConstants); // { appName: "Interview Prep", version: "1.0.0" }

const frozenConfig = Object.freeze({
  user: {
    role: "admin",
  },
});

frozenConfig.user.role = "guest";
console.log(frozenConfig.user.role); // guest

const frozenSettings = Object.freeze({
  theme: "dark",
  preferences: {
    language: "en",
    notifications: true,
  },
});

frozenSettings.theme = "light";
frozenSettings.preferences.language = "te";

console.log(frozenSettings.theme); // dark
console.log(frozenSettings.preferences.language); // te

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

const deepFrozenConfig = deepFreeze({
  user: {
    role: "admin",
  },
});

deepFrozenConfig.user.role = "guest";
console.log(deepFrozenConfig.user.role); // admin

const deeplyNestedConfig = deepFreeze({
  user: {
    role: "admin",
    permissions: {
      canEdit: true,
    },
  },
});

deeplyNestedConfig.user.role = "guest";
deeplyNestedConfig.user.permissions.canEdit = false;

console.log(deeplyNestedConfig.user.role); // admin
console.log(deeplyNestedConfig.user.permissions.canEdit); // true

/* 16. Property descriptors */
const profile = {};

Object.defineProperty(profile, "id", {
  value: 1001,
  writable: false,
  enumerable: true,
  configurable: false,
});

profile.id = 2002; // Ignored in non-strict mode because writable is false.
console.log(profile.id); // 1001
console.log(Object.keys(profile)); // [ "id" ]
console.log(Object.getOwnPropertyDescriptor(profile, "id"));

delete profile.id;
console.log(profile.id); // 1001

Object.defineProperty(profile, "secret", {
  value: "hidden",
  enumerable: false,
});

console.log(profile.secret); // hidden
console.log(Object.keys(profile)); // [ "id" ]

const descriptorUser = {
  name: "Karteek",
};

Object.defineProperty(descriptorUser, "password", {
  value: "secret123",
  enumerable: false,
});

console.log(descriptorUser.password); // secret123
console.log(Object.keys(descriptorUser)); // [ "name" ]

/* 17. Object.create and prototype lookup */
const animal = {
  eats: true,
  walk() {
    return "Animal is walking";
  },
};

const dog = Object.create(animal);
dog.name = "Bruno";

console.log(dog.name); // Bruno - own property.
console.log(dog.eats); // true - found on prototype.
console.log(dog.walk()); // Animal is walking
console.log(Object.hasOwn(dog, "eats")); // false - eats is inherited.

/* 18. Counting frequency using an object */
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
const fruitCount = {};

for (const fruit of fruits) {
  fruitCount[fruit] = (fruitCount[fruit] || 0) + 1;
}

console.log(fruitCount); // { apple: 3, banana: 2, orange: 1 }

/* 19. Grouping array items by a property */
const orders = [
  { id: 1, status: "delivered", total: 1200 },
  { id: 2, status: "pending", total: 900 },
  { id: 3, status: "delivered", total: 1500 },
  { id: 4, status: "cancelled", total: 300 },
];

const ordersByStatus = orders.reduce((groups, order) => {
  const status = order.status;
  groups[status] ??= [];
  groups[status].push(order);
  return groups;
}, {});

console.log(ordersByStatus);

/* 20. Convert entries to object */
const queryEntries = [
  ["search", "javascript"],
  ["page", "1"],
  ["sort", "latest"],
];

const queryObject = Object.fromEntries(queryEntries);
console.log(queryObject); // { search: "javascript", page: "1", sort: "latest" }

const entriesFromQueryObject = Object.entries(queryObject);
console.log(entriesFromQueryObject);
// [
//   ["search", "javascript"],
//   ["page", "1"],
//   ["sort", "latest"]
// ]

const backToQueryObject = Object.fromEntries(entriesFromQueryObject);
console.log(backToQueryObject); // { search: "javascript", page: "1", sort: "latest" }

const prices = {
  phone: 25000,
  keyboard: 1500,
  mouse: 800,
};

const discountedEntries = Object.entries(prices).map(([item, price]) => {
  return [item, price - price * 0.1];
});

const discountedPrices = Object.fromEntries(discountedEntries);
console.log(discountedPrices); // { phone: 22500, keyboard: 1350, mouse: 720 }

const privateUser = {
  name: "Karteek",
  password: "secret123",
  role: "admin",
};

const publicUser = Object.fromEntries(
  Object.entries(privateUser).filter(([key]) => key !== "password"),
);

console.log(publicUser); // { name: "Karteek", role: "admin" }
console.log(privateUser); // { name: "Karteek", password: "secret123", role: "admin" }

/* 21. Immutable update pattern */
const state = {
  user: {
    name: "Sneha",
    points: 40,
  },
  loggedIn: true,
};

const updatedState = {
  ...state,
  user: {
    ...state.user,
    points: state.user.points + 10,
  },
};

console.log(state.user.points); // 40 - original object was not changed.
console.log(updatedState.user.points); // 50
console.log(state === updatedState); // false
console.log(state.user === updatedState.user); // false
console.log(updatedState.loggedIn); // true
console.log(updatedState.user.name); // Sneha

const nestedState = {
  user: {
    name: "Sneha",
    address: {
      city: "Hyderabad",
      pinCode: 500001,
    },
  },
  loggedIn: true,
};

const updatedNestedState = {
  ...nestedState,
  user: {
    ...nestedState.user,
    address: {
      ...nestedState.user.address,
      city: "Bangalore",
    },
  },
};

console.log(nestedState.user.address.city); // Hyderabad
console.log(updatedNestedState.user.address.city); // Bangalore
