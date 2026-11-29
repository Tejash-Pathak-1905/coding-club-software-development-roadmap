import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

async function api(path, { method = 'GET', body, signal } = {}) {
  const headers = method === 'GET' ? {} : { 'X-Task-Trail': '1' };
  if (body) headers['Content-Type'] = 'application/json';
  const response = await fetch('/api' + path, {
    method,
    headers,
    body: body && JSON.stringify(body),
    signal,
  });
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error || 'Request failed.'), { status: response.status });
  return data;
}

function App() {
  const [tasks, setTasks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    api('/tasks', { signal: controller.signal })
      .then(setTasks)
      .catch(failure => {
        if (!controller.signal.aborted && failure.status !== 401) setError(failure.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function run(action) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (failure) {
      if (failure.status === 401) setTasks(null);
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  function signIn(event) {
    event.preventDefault();
    run(async () => {
      await api('/login', { method: 'POST', body: { password } });
      setPassword('');
      setTasks(await api('/tasks'));
    });
  }

  function addTask(event) {
    event.preventDefault();
    run(async () => {
      const task = await api('/tasks', { method: 'POST', body: { title } });
      setTasks(current => [task, ...current]);
      setTitle('');
    });
  }

  function changeTask(task, done) {
    run(async () => {
      const updated = await api(`/tasks/${task.id}`, { method: 'PATCH', body: { done } });
      setTasks(current => current.map(item => item.id === updated.id ? updated : item));
    });
  }

  function signOut() {
    run(async () => {
      await api('/logout', { method: 'POST' });
      setTitle('');
      setTasks(null);
    });
  }

  return (
    <main>
      <header>
        <h1>Task Trail</h1>
        {tasks && <button type="button" disabled={busy} onClick={signOut}>Sign out</button>}
      </header>
      {error && <p role="alert" className="error">{error}</p>}
      {loading ? <p role="status">Loading…</p> : tasks === null ? (
        <form onSubmit={signIn}>
          <label htmlFor="password">Passphrase</label>
          <input id="password" type="password" autoComplete="current-password" required
            value={password} onChange={event => setPassword(event.target.value)} />
          <button disabled={busy}>Sign in</button>
        </form>
      ) : (
        <>
          <form onSubmit={addTask}>
            <label htmlFor="title">New task</label>
            <input id="title" required maxLength={120}
              value={title} onChange={event => setTitle(event.target.value)} />
            <button disabled={busy}>Add task</button>
          </form>
          {tasks.length === 0 ? <p>No tasks yet.</p> : (
            <ul aria-label="Tasks">
              {tasks.map(task => (
                <li key={task.id}>
                  <label>
                    <input type="checkbox" checked={task.done} disabled={busy}
                      onChange={event => changeTask(task, event.target.checked)} />
                    {task.title}
                  </label>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
