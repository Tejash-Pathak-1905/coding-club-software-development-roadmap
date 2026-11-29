# Project 1 · Study Time

Write a command-line program that totals a list of study session lengths in minutes. This project needs Node.js only.

## Build it

1. Create `study-time.mjs` in your own practice folder. Use `process.argv.slice(2)` to read command-line arguments.
2. Export a function called `formatStudyTime` that accepts an array of strings. Reject an empty array and any value that is not a nonnegative whole number. Convert each input to a number, sum it, and use division and remainder to produce hours and minutes.
3. Call the function from the command line. Print the result when successful. On invalid input print a short message to stderr and set `process.exitCode = 1`.
4. Compare your implementation with [the reference](solution/study-time.mjs). Copy the [reference tests](solution/study-time.test.mjs) next to your implementation and run `node --test`.

| Command | Result |
| --- | --- |
| `node study-time.mjs 25 45` | `1h 10m` |
| `node study-time.mjs 60 0` | `1h 0m` |
| `node study-time.mjs 0` | `0h 0m` |
| `node study-time.mjs 25 tea` | Error on stderr and exit code 1. |

In PowerShell use `$LASTEXITCODE` to see the exit code immediately after the command. In a POSIX shell use `echo $?`.

To run the completed reference, open a terminal in `solution/` and run the same commands. As a stretch exercise, accept a `--help` flag without changing the existing results.

[Programming fundamentals](../../modules/03-programming-fundamentals/README.md) · [Debugging](../../modules/04-debugging-and-code-quality/README.md)
