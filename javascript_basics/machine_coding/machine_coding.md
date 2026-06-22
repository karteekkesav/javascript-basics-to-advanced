# Machine Coding Practice

## What It Means

Machine coding rounds test whether you can build a small working feature with clean code, edge cases, and readable structure.

## Why Interviewers Ask It

Senior frontend developers must turn requirements into working UI quickly. Interviewers check state handling, DOM updates, accessibility basics, code organization, and performance.

## Practice Tasks

### 1. Todo List

Features:

- Add todo.
- Delete todo.
- Mark complete.
- Filter all, active, completed.

Important interview points:

- Keep state separate from rendering.
- Trim empty input.
- Use event delegation for delete and toggle actions.

### 2. Search with Debounce

Features:

- Search as the user types.
- Wait before filtering or API calling.
- Show empty state.

Important interview points:

- Debounce prevents unnecessary work.
- Cancel stale API calls in real apps.

### 3. Tabs

Features:

- Click tab to show panel.
- Only one tab active at a time.
- Use proper selected state.

### 4. Modal

Features:

- Open modal.
- Close by button.
- Close by outside click.
- Close with Escape key.

### 5. Accordion

Features:

- Expand and collapse sections.
- Optionally allow one section open at a time.

### 6. Pagination

Features:

- Show page items.
- Next and previous buttons.
- Disable buttons at boundaries.

### 7. Typeahead

Features:

- Filter suggestions.
- Support keyboard selection.
- Show no-result state.

### 8. Data Table

Features:

- Sort by column.
- Filter rows.
- Keep original data unchanged.

## Common Output Questions

### Question 1

Why separate state from render?

Answer: state is the source of truth. Rendering should only display the current state. This makes updates easier to reason about.

### Question 2

Why use event delegation in a todo list?

Answer: todo items are dynamic. A single parent listener can handle clicks for items created later.

### Question 3

Why debounce search?

Answer: search input can fire many times quickly. Debounce reduces unnecessary filtering or API calls.

## Senior-Level Explanation

In machine coding, do not jump directly into DOM manipulation everywhere. Keep a small state object or array, write small functions that update state, and call a render function. This is the same mental model used by modern UI libraries.

Handle empty states, repeated clicks, disabled states, cleanup, and accessibility basics such as buttons, labels, and keyboard support.

## Coding Practice

Start with:

1. [Todo List](todo.html)
2. [Search with Debounce](search_debounce.html)
3. [Tabs](tabs.html)
4. [Modal](modal.html)
5. [Accordion](accordion.html)
6. [Pagination](pagination.html)
7. [Typeahead](typeahead.html)
8. [Data Table](data_table.html)

## Interview Summary

- Keep state separate from rendering.
- Validate input.
- Handle empty and boundary states.
- Use event delegation for dynamic lists.
- Use debounce for search.
- Keep code small and readable.
- Explain tradeoffs while coding.

