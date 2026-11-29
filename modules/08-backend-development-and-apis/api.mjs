import { createServer } from 'node:http';

const tasks = [];
let nextId = 1;

function send(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 4096) {
      // Drain the rest without retaining a large request in memory.
      chunks.length = 0;
    } else {
      chunks.push(chunk);
    }
  }
  if (size > 4096) throw new Error('Request is too large.');
  return JSON.parse(Buffer.concat(chunks));
}

createServer(async (request, response) => {
  if (request.url === '/tasks' && request.method === 'GET') {
    return send(response, 200, tasks);
  }
  if (request.url === '/tasks' && request.method === 'POST') {
    let body;
    try {
      body = await readJson(request);
    } catch {
      return send(response, 400, { error: 'Send a small JSON request.' });
    }
    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    if (!title || title.length > 120) return send(response, 400, { error: 'Enter a task title.' });
    const task = { id: nextId++, title, done: false };
    tasks.push(task);
    return send(response, 201, task);
  }
  // Add PATCH /tasks/:id here. Validate the task ID and boolean body first.
  return send(response, 404, { error: 'Route not found.' });
}).listen(3000, '127.0.0.1', () => {
  console.log('Task API listening at http://127.0.0.1:3000/tasks');
});
