import { useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Read React Quick Start', done: true },
  { id: 2, title: 'Build a task row', done: false },
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);

  return (
    <main>
      <h1>Task practice</h1>
      <p>{tasks.length} tasks</p>
      {/* Render a keyed list. Use setTasks to add and update tasks. */}
    </main>
  );
}
