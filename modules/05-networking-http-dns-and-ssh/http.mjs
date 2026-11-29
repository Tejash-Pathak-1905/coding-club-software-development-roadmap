import { createServer } from 'node:http';

createServer((request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('Hello over HTTP!\n');
}).listen(3000, '127.0.0.1', () => {
  console.log('Listening at http://127.0.0.1:3000/');
});
