# DOM and Browser Concepts

## What It Means

The DOM is the browser's object representation of an HTML page. JavaScript can read, update, create, and remove DOM nodes.

Browser concepts include events, storage, rendering, cookies, and Web APIs.

## Why Interviewers Ask It

Senior frontend work is not only framework code. You must understand what React, Angular, or Vue ultimately interact with: the browser.

## DOM Selection and Update

```js
const title = document.querySelector("h1");
title.textContent = "JavaScript Interview Prep";
```

Use DOM APIs to read and update the page.

### `querySelector()` vs `getElementById()`

`document.getElementById()` selects an element by its `id` only.

```html
<h1 id="title">Hello</h1>
```

```js
const title = document.getElementById("title");
```

Do not use `#` with `getElementById()`.

```js
document.getElementById("title");
```

`document.querySelector()` selects the first matching element using a CSS selector.

```js
const title = document.querySelector("#title");
```

Here, `#title` means id selector, same as CSS.

`querySelector()` can select many kinds of selectors:

```js
document.querySelector("#title"); // id
document.querySelector(".card"); // class
document.querySelector("button"); // tag
document.querySelector("ul li"); // nested selector
document.querySelector("[data-id='1']"); // attribute selector
```

Example:

```html
<div id="app">
  <h1 id="title">Hello</h1>
  <button class="btn">Click</button>
</div>
```

```js
document.getElementById("title"); // h1#title
document.querySelector("#title"); // h1#title
document.querySelector(".btn"); // button.btn
document.querySelector("#app .btn"); // button.btn
```

Main differences:

```txt
getElementById("title")
- only selects by id
- do not use #
- returns the element with that id or null

querySelector("#title")
- uses CSS selector syntax
- use # for id, . for class
- can select id, class, tag, attribute, and nested selectors
- returns the first matching element or null
```

Interview answer: `getElementById` selects an element only by id and takes the id name without `#`. `querySelector` selects the first element matching any CSS selector, so it is more flexible.

## Event Bubbling and Capturing

Events usually move in three phases:

1. Capturing phase: from document down to target.
2. Target phase: event reaches the clicked element.
3. Bubbling phase: from target back up.

## Event Delegation

```js
document.getElementById("list").addEventListener("click", (event) => {
  if (event.target.matches("li")) {
    console.log(event.target.textContent);
  }
});
```

Event delegation means using one parent listener to handle events from child elements.

## `event.target` vs `event.currentTarget`

- `event.target`: the actual element that started the event.
- `event.currentTarget`: the element where the listener is attached.

Example:

```html
<div id="parent">
  <button id="child">Click me</button>
</div>
```

```js
const parent = document.getElementById("parent");

parent.addEventListener("click", (event) => {
  console.log("target:", event.target.id);
  console.log("currentTarget:", event.currentTarget.id);
});
```

If you click the button:

```txt
target: child
currentTarget: parent
```

Why?

The actual clicked element is:

```js
event.target; // button#child
```

The listener is attached to:

```js
event.currentTarget; // div#parent
```

Simple memory:

```txt
target = where the event started
currentTarget = where the listener is running
```

If the listener is attached directly to the button:

```js
const child = document.getElementById("child");

child.addEventListener("click", (event) => {
  console.log("target:", event.target.id);
  console.log("currentTarget:", event.currentTarget.id);
});
```

Click the button:

```txt
target: child
currentTarget: child
```

Here both are the same because the clicked element and listener element are the same.

This is very useful in event delegation:

```html
<ul id="menu">
  <li>Cameras</li>
  <li>Shoes</li>
  <li>Laptops</li>
</ul>
```

```js
const menu = document.getElementById("menu");

menu.addEventListener("click", (event) => {
  console.log(event.target); // clicked li
  console.log(event.currentTarget); // ul#menu
});
```

If you click `Shoes`:

```txt
target: li containing Shoes
currentTarget: ul#menu
```

In event delegation, we attach one listener to the parent but use `event.target` to know which child was clicked.

Interview answer: `event.target` is the actual element that triggered the event. `event.currentTarget` is the element where the listener is currently attached or running. They are the same when the listener is on the clicked element, and different when the event bubbles to a parent.

## Prevent Default and Stop Propagation

`preventDefault()` and `stopPropagation()` solve different problems.

`preventDefault()` stops the browser's default action.

`stopPropagation()` stops the event from moving to parent elements.

### `preventDefault()`

Example: form submit normally refreshes or navigates the page.

```html
<form id="login-form">
  <input placeholder="Name" />
  <button>Submit</button>
</form>
```

```js
const form = document.getElementById("login-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  console.log("Form submitted with JavaScript");
});
```

Without `event.preventDefault()`, the browser may reload or navigate the page. With it, the browser default submit behavior is stopped, and your JavaScript can handle the form.

Another example: link navigation.

```html
<a id="profile-link" href="https://example.com">Profile</a>
```

```js
document.getElementById("profile-link").addEventListener("click", (event) => {
  event.preventDefault();

  console.log("Link click handled by JavaScript");
});
```

The link will not navigate to `https://example.com`.

### `stopPropagation()`

Example: child click also triggers parent click because of bubbling.

```html
<div id="parent">
  Parent
  <button id="child">Child</button>
</div>
```

```js
document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});

document.getElementById("child").addEventListener("click", (event) => {
  event.stopPropagation();

  console.log("Child clicked");
});
```

When clicking child, output:

```js
Child clicked
```

Without `event.stopPropagation()`, output would be:

```js
Child clicked
Parent clicked
```

because the event bubbles from child to parent.

### Main Difference

```txt
preventDefault()
- stops browser default behavior
- examples: form submit, link navigation, checkbox toggle
- does not stop bubbling by itself

stopPropagation()
- stops event bubbling/capturing to other elements
- examples: child click should not trigger parent click
- does not stop browser default behavior by itself
```

### Using Both Together

```html
<div id="card">
  <a id="card-link" href="https://example.com">Open Profile</a>
</div>
```

```js
document.getElementById("card").addEventListener("click", () => {
  console.log("Card clicked");
});

document.getElementById("card-link").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();

  console.log("Link handled manually");
});
```

Clicking the link:

```js
Link handled manually
```

What happened?

```txt
preventDefault() stopped link navigation.
stopPropagation() stopped the click from reaching the card.
```

Interview answer: `preventDefault()` stops the browser's default action for an event. `stopPropagation()` stops the event from continuing through the DOM tree. They are independent and can be used separately or together.

## Local Storage, Session Storage, and Cookies

- `localStorage`: persists until manually cleared.
- `sessionStorage`: persists for one browser tab session.
- Cookies: sent to the server with matching requests.

Use storage carefully. Do not store secrets such as passwords or tokens without understanding security risks.

These are browser storage options. They let the browser save small pieces of data.

### `localStorage`

`localStorage` stores data with no automatic expiry.

It stays even if you refresh the page, close the tab, close the browser, or restart the computer.

It is cleared only when:

- You manually remove it.
- Browser or site data is cleared.
- Your code removes it.

```js
localStorage.setItem("theme", "dark");

console.log(localStorage.getItem("theme")); // dark
```

Remove one item:

```js
localStorage.removeItem("theme");
```

Clear all `localStorage` values for that site:

```js
localStorage.clear();
```

Common use cases:

- Theme preference.
- Language preference.
- Non-sensitive UI settings.

### `sessionStorage`

`sessionStorage` stores data only for one tab session.

It survives page refresh, but it is cleared when that tab is closed.

```js
sessionStorage.setItem("step", "2");

console.log(sessionStorage.getItem("step")); // 2
```

Common use cases:

- Multi-step form progress.
- Temporary tab-specific data.
- One-tab workflow state.

If you open the same website in another tab, that tab gets separate `sessionStorage`.

### Cookies

Cookies are small pieces of data stored by the browser. Cookies can be sent automatically to the server with matching requests.

```js
document.cookie = "username=Karteek";
console.log(document.cookie);
```

Cookie with expiry:

```js
document.cookie = "theme=dark; max-age=3600";
```

This expires after `3600` seconds, which is 1 hour.

Cookie with path:

```js
document.cookie = "theme=dark; path=/";
```

Cookies are commonly used for:

- Server sessions.
- Tracking preferences.
- Authentication flows.

Important security point: do not store passwords in `localStorage`, `sessionStorage`, or normal JavaScript-readable cookies.

### Main Difference

```txt
localStorage
- saved until manually cleared
- not sent to server automatically
- available across tabs of same site

sessionStorage
- saved only for current tab session
- cleared when tab closes
- not sent to server automatically

cookies
- can have expiry
- sent to server automatically with requests
- smaller storage size
- can be configured with security flags
```

Example comparison:

```js
localStorage.setItem("theme", "dark");
sessionStorage.setItem("checkoutStep", "2");
document.cookie = "language=en; max-age=3600";

console.log(localStorage.getItem("theme")); // dark
console.log(sessionStorage.getItem("checkoutStep")); // 2
console.log(document.cookie); // language=en
```

Interview answer: `localStorage` persists until manually cleared and is good for long-term non-sensitive preferences. `sessionStorage` lasts only for the current tab session and is good for temporary data. Cookies can be sent to the server automatically and are commonly used for server sessions and authentication-related flows, but sensitive data must be handled carefully with secure cookie flags.

## Rendering: Reflow and Repaint

- Reflow: browser recalculates layout.
- Repaint: browser redraws pixels.

Changing width, height, or position can trigger reflow. Changing color usually triggers repaint.

## Common Output Questions

### Question 1

```js
parent.addEventListener("click", () => console.log("parent"));
child.addEventListener("click", () => console.log("child"));
```

When child is clicked:

```js
child
parent
```

The event bubbles from child to parent.

### Question 2

```js
button.addEventListener("click", (event) => {
  console.log(event.target === event.currentTarget);
});
```

If the exact button is clicked, output is:

```js
true
```

If a nested icon inside the button is clicked, `target` may be the icon and `currentTarget` is still the button.

## Senior-Level Explanation

The browser has a rendering pipeline. JavaScript changes can affect style, layout, paint, and compositing. Senior developers reduce expensive DOM work, delegate events for dynamic lists, clean up listeners, and avoid memory leaks.

## Coding Practice

1. Build a list using event delegation.
2. Create a modal that closes on outside click.
3. Store a theme value in `localStorage`.
4. Explain `target` and `currentTarget`.
5. Explain why too many layout reads and writes can hurt performance.

## Interview Summary

- DOM is the browser representation of HTML.
- Events can capture and bubble.
- Event delegation uses a parent listener.
- `target` is the event source.
- `currentTarget` is the listener element.
- `localStorage` persists longer than `sessionStorage`.
- Reflow is usually more expensive than repaint.
