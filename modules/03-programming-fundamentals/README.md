# 03 · Programming fundamentals

Write small JavaScript functions and compose them into a CLI.

**Before you start** · [01 · Computer, terminal, and development setup](../01-computer-terminal-and-dev-setup/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Practice strings, numbers, booleans, arrays, and objects. Learn how values move through assignments, conditions, and loops.
2. Write functions with inputs and return values. Practice modules, scope, and error handling.
3. Learn promises and `async`/`await` after writing a synchronous program. Know when you are waiting on files or a network request.

## Worked idea

`process.argv` supplies strings even when they look like numbers. Convert them at the program boundary, then keep arithmetic in a function that receives predictable values. For example, JavaScript evaluates `'25' + '45'` as `'2545'`.

## Resources

- Start with grammar and types, control flow, functions, and collections. Return for promises. [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- Compare what Node and the browser provide to JavaScript. [Node.js introduction](https://nodejs.org/learn/getting-started/introduction-to-nodejs)

## Practice

Use the [CLI project](../../projects/01-command-line-tool/README.md). Build the function that converts minutes to hours and minutes, then pass command-line arguments into it.

**Finish check** · `node study-time.mjs 25 45` displays `1h 10m`. An invalid argument produces an error and a nonzero exit code.

**If you get stuck** · Trace a function with two different inputs. Watch for strings from `process.argv` and accidental string concatenation.

## Continue

[04 · Debugging and code quality](../04-debugging-and-code-quality/README.md), [06 · Web fundamentals and accessibility](../06-web-fundamentals-and-accessibility/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md)

[All routes and modules](../../ROADMAP.md)
