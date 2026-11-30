# 04 · Debugging and code quality

Reproduce, locate, and fix a small bug with a test.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md)

## Turn a symptom into a reproducible case

Write down what you did, what you expected, and what happened. For a duration formatter, a useful report is “input 70 minutes, expected `1h 10m`, got `0h 10m`.” Try a small input that fails and one that still works. Keep the reproduction unchanged while you investigate so you can tell whether a change fixed it.

## Follow the data through the program

Read an error from top to bottom. After the error message, find the first frame that points into your own code. For wrong output with no exception, trace the inputs, intermediate values, and result. The first value that diverges from your expectation narrows the search.

Save this intentionally incorrect program as `format.test.mjs`:

~~~js
import assert from 'node:assert/strict';
import { test } from 'node:test';

function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 100);
  return hours + 'h ' + (minutes % 60) + 'm';
}

test('splits 70 minutes into hours and a remainder', () => {
  assert.equal(formatMinutes(70), '1h 10m');
});
~~~

Run `node --test format.test.mjs`. Compare the actual `0h 10m` to the expected `1h 10m`. The remainder shows that part of the calculation works. Set a breakpoint on the `return` line in your editor, or temporarily log `{ minutes, hours }`. When the function receives `70`, the value of `hours` is `0`. Change the divisor to `60`, run the test again, and remove any temporary logging.

## Make the next change easier to verify

A readable function names its inputs clearly and does one recognizable job. Keep input parsing, arithmetic, and terminal output separate where practical. That lets you test the arithmetic directly without starting a process. After the fix, add a boundary assertion for `59`, `60`, or `61`. For example, `60` should produce `1h 0m`. A test that makes the original bug reappear if you undo the fix is a regression test.

| Tool | When to use it |
| --- | --- |
| Stack trace | A program threw an error and you need to locate the call that triggered it. |
| Breakpoint | You need to pause and examine variables in a running program. |
| Focused log | You need to compare values across several runs or at a boundary. |
| Regression test | You want to check that the same behavior still works after future edits. |

**Check your understanding** · A passing test for `20` minutes gives weak evidence about hour conversion. A case at or above `60` exercises the behavior that failed.

## Practice

In a copy of the CLI, temporarily change its divide-by-60 operation to divide by 100. Run `node --test`, trace the failing conversion in the debugger, and restore the correct result. Add a test for a boundary you care about.

**Finish check** · You can show the failing assertion, the faulty expression, and the passing assertion after the fix.

**If you get stuck** · If the breakpoint never triggers, check the exact file and runtime launched by the debugger.

## Further reading

- Practice breakpoint, step over, and inspect variables. [VS Code debugging](https://code.visualstudio.com/docs/debugtest/debugging)
- Use the introductory example with `node:assert/strict`. [Node test runner](https://nodejs.org/api/test.html)

## Continue

[08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [11 · Testing](../11-testing/README.md)

[All routes and modules](../../ROADMAP.md)
