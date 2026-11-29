# 06 · Web fundamentals and accessibility

Build a page with semantic HTML, responsive CSS, and working keyboard interaction.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md), [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Start with headings, landmarks, labels, links, and buttons. Use Flexbox or Grid to lay out elements.
2. Use browser DevTools to inspect the DOM and CSS. Add a form handler with `addEventListener` and update text with `textContent`.
3. Check visible focus, label association, narrow screens, keyboard order, and contrast.

## Worked idea

A `<label>` gives an input a usable name. Match its `for` value to the input's `id` so a click on the label moves focus to the input. A real `<button>` already has keyboard behavior and communicates its purpose to assistive technology.

## Resources

- Study structuring content, CSS layout, and dynamic scripting in that order. [MDN core modules](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core)
- Try the title, headings, contrast, keyboard, and form-label checks. [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)

## Practice

Create `index.html` with a heading, labeled task input, submit button, and empty list. On form submission add an `li` using `textContent`. Open the file in a browser and repeat the whole flow using the keyboard.

**Finish check** · A label activates its input, Enter submits, focus is visible, and the page works at a narrow mobile width.

**If you get stuck** · If submit refreshes the page, check that the form's submit handler calls `event.preventDefault()`.

## Continue

[07 · Frontend development with React](../07-frontend-development/README.md), [10 · Full-stack integration](../10-full-stack-integration/README.md)

[All routes and modules](../../ROADMAP.md)
