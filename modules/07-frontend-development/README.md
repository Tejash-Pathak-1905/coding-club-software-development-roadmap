# 07 · Frontend development with React

Build a React task list from components, props, and state.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md), [06 · Web fundamentals and accessibility](../06-web-fundamentals-and-accessibility/README.md)

## Think in components and state

A React component is a JavaScript function that describes a part of the interface. It returns **JSX**, a syntax that mixes markup with JavaScript expressions in braces. Use `className` for a CSS class and `htmlFor` for a label’s target. Components receive inputs called **props**. **State** records data that changes, such as the input value or task list.

React renders again when an event calls a state setter. Each render reads a snapshot of state. If the next value depends on the previous one, pass an updater function. Create a new array or object when updating state so React can work with the changed value.

## Render a task list and toggle a row

Set up the [React starter](starter/README.md) and replace the generated `src/App.jsx` with this complete example:

~~~jsx
import { useState } from 'react';

function TaskRow({ task, onToggle }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={task.done} onChange={onToggle} />
        {task.title}
      </label>
    </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Read the lesson', done: false },
    { id: 2, title: 'Run the starter', done: true },
  ]);

  function toggle(id) {
    setTasks(current => current.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  return (
    <main>
      <h1>Task practice</h1>
      {tasks.length === 0 ? <p>No tasks yet.</p> : (
        <ul>
          {tasks.map(task => (
            <TaskRow key={task.id} task={task} onToggle={() => toggle(task.id)} />
          ))}
        </ul>
      )}
    </main>
  );
}
~~~

`App` owns the list. `TaskRow` receives a single task and reports a click through its callback. The ID gives React a stable identity for each row when the list changes. Use an ID from your data or generate it when creating the item. Generating a new key during each render makes React treat the row as a new element and can reset focus or local state.

## Add a controlled form and prepare for server data

Use `const [title, setTitle] = useState('')` to keep the input value in state. Give the input `value={title}` and `onChange={event => setTitle(event.target.value)}`. On form submission, call `event.preventDefault()`, trim the title, and create a new task once. Append it with `setTasks(current => [...current, newTask])`, then clear the input. Associate the input with a visible label.

When data comes from a server, give the screen separate loading, empty, error, and ready states. An empty result can be a successful response. A failed request needs feedback and usually a retry. Use `npm run dev` while editing. `npm run build` produces the static assets a production server can serve.

**Check your understanding** · A checkbox is controlled because its `checked` value comes from React state. The click calls your updater, then React renders the checkbox using the new value.

## Practice

Use the [module starter](starter/README.md). Begin with an in-memory task array. Add a labeled form, then move a checkbox row into `TaskRow`. Keep the state in `App`.

**Finish check** · Add and toggle two tasks with keyboard controls. The list renders stable keys and includes an empty state.

**If you get stuck** · If a click mutates an array but the UI stays stale, create a new array and pass it to the state setter.

## Further reading

- Complete displaying data, rendering lists, events, and sharing state. [React Quick Start](https://react.dev/learn)
- Work through state snapshots and updating arrays. [React state](https://react.dev/learn/adding-interactivity)
- Read development versus production builds. [Vite guide](https://vite.dev/guide/)

## Continue

[10 · Full-stack integration](../10-full-stack-integration/README.md), [11 · Testing](../11-testing/README.md)

[All routes and modules](../../ROADMAP.md)
