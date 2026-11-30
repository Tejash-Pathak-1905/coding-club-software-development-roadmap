# 03 · Programming fundamentals

Write small JavaScript functions and compose them into a CLI.

**Before you start** · [01 · Computer, terminal, and development setup](../01-computer-terminal-and-dev-setup/README.md)

## Values, variables, and decisions

A program transforms input into output. A value can be a string such as `'25'`, a number such as `25`, a boolean such as `true`, an array, or an object. An array is an ordered collection. An object groups named properties, such as `{ title: 'Read', done: false }`. Use `const` for a variable you do not reassign and `let` when you need to update it.

JavaScript reads command-line arguments as strings. `'25' + '45'` yields `'2545'`, while `Number('25') + Number('45')` yields `70`. Validate before converting because `Number('')` is `0`. A condition lets you reject an invalid input. A loop applies the same operation to each item in an array.

## Build a small program around a function

Save this as `minutes.mjs` in a practice directory:

~~~js
function totalMinutes(values) {
  if (values.length === 0) {
    throw new Error('Enter at least one duration.');
  }

  let total = 0;
  for (const value of values) {
    if (!/^\d+$/.test(value)) {
      throw new Error('Use nonnegative whole minutes.');
    }
    total += Number(value);
    if (!Number.isSafeInteger(total)) {
      throw new Error('Total is too large.');
    }
  }
  return total;
}

try {
  const minutes = totalMinutes(process.argv.slice(2));
  const hours = Math.floor(minutes / 60);
  console.log(hours + 'h ' + (minutes % 60) + 'm');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
~~~

Run `node minutes.mjs 25 45` to print `1h 10m`, then try `node minutes.mjs 25 tea` to see the error. `slice(2)` removes the Node executable and script path from the argument list. The regular expression requires at least one digit and matches the whole string. Division gives the hours, and `%` gives the remainder. `return` sends a value back to the caller, while `throw` interrupts normal execution and lets the caller decide how to report the problem.

## Organize code and wait for I/O

A variable declared inside a function is local to that function. Put logic with a clear input and output in a function so you can call it from both your program and its tests. In a JavaScript module, `export` makes a value available and `import` brings it into another file. Node treats `.mjs` files as modules.

File and network operations often return a **promise**, which represents a result that will arrive later. `await` pauses the surrounding async function or module until the promise settles. A rejected promise becomes an error at the `await` expression. This example prints the script file’s character count. Save it as its own `.mjs` file:

~~~js
import { readFile } from 'node:fs/promises';

const script = await readFile(new URL(import.meta.url), 'utf8');
console.log(script.length);
~~~

**Check your understanding** · `totalMinutes` receives an array of strings and returns a number. The code outside that function decides how to display it and what exit status to use.

## Practice

Use the [CLI project](../../projects/01-command-line-tool/README.md). Build the function that converts minutes to hours and minutes, then pass command-line arguments into it.

**Finish check** · `node study-time.mjs 25 45` displays `1h 10m`. An invalid argument produces an error and a nonzero exit code.

**If you get stuck** · Trace a function with two different inputs. Watch for strings from `process.argv` and accidental string concatenation.

## Further reading

- Start with grammar and types, control flow, functions, and collections. Return for promises. [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- Compare what Node and the browser provide to JavaScript. [Node.js introduction](https://nodejs.org/learn/getting-started/introduction-to-nodejs)

## Continue

[04 · Debugging and code quality](../04-debugging-and-code-quality/README.md), [06 · Web fundamentals and accessibility](../06-web-fundamentals-and-accessibility/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md)

[All routes and modules](../../ROADMAP.md)
