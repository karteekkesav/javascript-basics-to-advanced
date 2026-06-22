/* DOM and browser concepts examples
   Open this file through index.html or paste examples into the browser console. */

const app = document.createElement("section");
app.innerHTML = `
  <h2 id="title">DOM Practice</h2>
  <form id="todo-form">
    <input id="todo-input" placeholder="Add item" />
    <button class="btn">Add</button>
  </form>
  <ul id="todo-list">
    <li>Revise event bubbling</li>
    <li>Practice event delegation</li>
  </ul>
`;

document.body.append(app);

const titleById = document.getElementById("title");
console.log(titleById.textContent); // DOM Practice

const titleBySelector = document.querySelector("#title");
console.log(titleBySelector.textContent); // DOM Practice

const buttonByClass = document.querySelector(".btn");
console.log(buttonByClass.textContent); // Add

const firstListItem = document.querySelector("#todo-list li");
console.log(firstListItem.textContent); // Revise event bubbling

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  if (event.target.matches("li")) {
    // event.target is the actual li that was clicked.
    console.log("target:", event.target.textContent);

    // event.currentTarget is the element where this listener is attached.
    console.log("currentTarget:", event.currentTarget.id);
    event.target.remove();
  }
});

localStorage.setItem("interview-theme", "light");
console.log(localStorage.getItem("interview-theme")); // light
