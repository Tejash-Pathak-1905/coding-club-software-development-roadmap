# 06 · Web fundamentals and accessibility

Build a page with semantic HTML, responsive CSS, and working keyboard interaction.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md), [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md)

## Give each part of the page a job

HTML supplies structure and meaning. CSS controls layout and presentation. JavaScript responds to events and changes the page. A form is a good example. A `label` describes the input, the browser handles keyboard submission, and a JavaScript handler adds the task to the page.

A browser represents the HTML as the **DOM**, a tree of elements your script can read and update. Select an element using its ID with `document.querySelector()`. Create a new element with `document.createElement()` and add it to the tree with `append()`.

## Build a small accessible page

Create `index.html` in a practice folder and open it in a browser:

~~~html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Task practice</title>
  <style>
    body { font: 1rem system-ui; margin: 1rem; }
    main { max-width: 32rem; margin-inline: auto; }
    form { display: grid; gap: .5rem; }
    button { justify-self: start; }
    :focus-visible { outline: 3px solid #165bc8; outline-offset: 3px; }
    li { overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <main>
    <h1>Task practice</h1>
    <form id="task-form">
      <label for="task">Task name</label>
      <input id="task" required maxlength="120">
      <button type="submit">Add task</button>
    </form>
    <p id="status" role="status"></p>
    <ul id="tasks" aria-label="Tasks"></ul>
  </main>
  <script>
    const form = document.querySelector('#task-form');
    const input = document.querySelector('#task');
    const status = document.querySelector('#status');
    const tasks = document.querySelector('#tasks');

    form.addEventListener('submit', event => {
      event.preventDefault();
      const title = input.value.trim();
      if (!title) {
        status.textContent = 'Enter a task name.';
        input.focus();
        return;
      }
      const item = document.createElement('li');
      item.textContent = title;
      tasks.append(item);
      const count = tasks.children.length;
      status.textContent = count === 1 ? '1 task in the list.' : count + ' tasks in the list.';
      form.reset();
      input.focus();
    });
  </script>
</body>
</html>
~~~

The label’s `for` value matches the input’s `id`. Clicking it should focus the input. The native button can be reached by Tab and activated with Enter or Space. The handler calls `preventDefault()` to keep the page in place and sets `textContent` so text typed by the user is inserted as text. The status region can announce the result to assistive technology. It exists before JavaScript updates it.

## Check layout and interaction

The viewport setting tells mobile browsers to use the device width. The form’s grid stacks controls vertically, and `max-width` keeps the content from stretching across a wide monitor. Resize the page to a narrow width and add a long title. Then use Tab and Shift+Tab to move around, type a task, press Enter, and check where focus lands. Inspect the form and computed styles in DevTools if a layout rule has no visible effect.

**Check your understanding** · A styled `div` has no built-in button behavior. Using a native `button` gives the browser an interactive element with a role and keyboard behavior.

## Practice

Adapt the sample page to track study topics. Add a short instruction above the form, then test a normal task, a whitespace-only title, and a long title. Repeat the workflow using only the keyboard and check the layout at a narrow width.

**Finish check** · A label activates its input, Enter submits, focus is visible, and the page works at a narrow mobile width.

**If you get stuck** · If submit refreshes the page, check that the form's submit handler calls `event.preventDefault()`.

## Further reading

- Study structuring content, CSS layout, and dynamic scripting in that order. [MDN core modules](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core)
- Try the title, headings, contrast, keyboard, and form-label checks. [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)

## Continue

[07 · Frontend development with React](../07-frontend-development/README.md), [10 · Full-stack integration](../10-full-stack-integration/README.md)

[All routes and modules](../../ROADMAP.md)
