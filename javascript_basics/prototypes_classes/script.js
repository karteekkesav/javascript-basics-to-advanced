/* Prototypes and classes examples */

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
console.log(dog.walk()); // Animal is walking
console.log(Object.hasOwn(dog, "eats")); // false

function User(name) {
  this.name = name;
}

User.prototype.sayName = function () {
  return this.name;
};

const userOne = new User("Asha");
const userTwo = new User("Ravi");

console.log(userOne.sayName()); // Asha
console.log(userOne.sayName === userTwo.sayName); // true

class Employee {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  describe() {
    return `${this.name} is a ${this.role}`;
  }
}

class FrontendDeveloper extends Employee {
  constructor(name, framework) {
    super(name, "Frontend Developer");
    this.framework = framework;
  }

  describeStack() {
    return `${this.name} works with ${this.framework}`;
  }
}

const developer = new FrontendDeveloper("Karteek", "React");
console.log(developer.describe()); // Karteek is a Frontend Developer
console.log(developer.describeStack()); // Karteek works with React
console.log(developer instanceof Employee); // true
console.log(developer instanceof FrontendDeveloper); // true

const arr = [];
console.log(Object.getPrototypeOf(arr) === Array.prototype); // true
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true

