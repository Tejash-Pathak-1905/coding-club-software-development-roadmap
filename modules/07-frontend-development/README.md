# 07 · Frontend development with React

Build a React task list from components, props, and state.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md), [06 · Web fundamentals and accessibility](../06-web-fundamentals-and-accessibility/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Start with JSX and render a list with stable keys. Move a row into a component with props.
2. Use controlled input and state updates to add and toggle tasks. Use a state updater when deriving the next value from the old value.
3. Handle loading, empty, and error states when data comes from an API.

## Worked idea

Props are inputs passed into a component. State records data that can change over time. When a task is edited, use `map` to replace that task with a new object and keep the rest of the array. React can then render the updated state.

## Resources

- Complete displaying data, rendering lists, events, and sharing state. [React Quick Start](https://react.dev/learn)
- Work through state snapshots and updating arrays. [React state](https://react.dev/learn/adding-interactivity)
- Read development versus production builds. [Vite guide](https://vite.dev/guide/)

## Practice

Use the [module starter](starter/README.md). Begin with an in-memory task array. Add a labeled form, then move a checkbox row into `TaskRow`. Keep the state in `App`.

**Finish check** · Add and toggle two tasks with keyboard controls. The list renders stable keys and includes an empty state.

**If you get stuck** · If a click mutates an array but the UI stays stale, create a new array and pass it to the state setter.

## Continue

[10 · Full-stack integration](../10-full-stack-integration/README.md), [11 · Testing](../11-testing/README.md)

[All routes and modules](../../ROADMAP.md)
