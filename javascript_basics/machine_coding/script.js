/* Machine coding helper patterns */

function createTodoStore() {
  let todos = [];
  let nextId = 1;

  return {
    add(text) {
      const trimmedText = text.trim();

      if (!trimmedText) {
        return todos;
      }

      todos = [
        ...todos,
        {
          id: nextId++,
          text: trimmedText,
          completed: false,
        },
      ];

      return todos;
    },
    toggle(id) {
      todos = todos.map((todo) => {
        return todo.id === id ? { ...todo, completed: !todo.completed } : todo;
      });

      return todos;
    },
    remove(id) {
      todos = todos.filter((todo) => todo.id !== id);
      return todos;
    },
    getAll() {
      return todos;
    },
  };
}

function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

function sortByKey(items, key, direction = "asc") {
  const multiplier = direction === "asc" ? 1 : -1;

  return [...items].sort((a, b) => {
    if (a[key] > b[key]) {
      return 1 * multiplier;
    }

    if (a[key] < b[key]) {
      return -1 * multiplier;
    }

    return 0;
  });
}

function filterByText(items, key, query) {
  const normalizedQuery = query.toLowerCase();

  return items.filter((item) => {
    return item[key].toLowerCase().includes(normalizedQuery);
  });
}

const todoStore = createTodoStore();
todoStore.add("Revise closures");
todoStore.add("Practice event loop");

console.log(todoStore.getAll());
console.log(paginate([1, 2, 3, 4, 5], 2, 2)); // [ 3, 4 ]

const users = [
  { name: "Ravi", score: 80 },
  { name: "Asha", score: 95 },
  { name: "Meera", score: 75 },
];

console.log(sortByKey(users, "score", "desc"));
console.log(filterByText(users, "name", "as")); // [ { name: "Asha", score: 95 } ]
