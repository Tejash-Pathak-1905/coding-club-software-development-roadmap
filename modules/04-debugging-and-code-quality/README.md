# 04 · Debugging and code quality

Reproduce, locate, and fix a small bug with a test.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Write down inputs, expected output, and actual output before changing code.
2. Read the first stack frame in your own code. Use a breakpoint or print a carefully chosen variable.
3. Separate input parsing from business logic. Name intent, format consistently, and use a small regression test to preserve the fix.

## Worked idea

Make one observation before each change. For a wrong total, inspect the input, then the running total, then the formatted result. The first value that differs from your expectation usually points to the smallest relevant piece of code.

## Resources

- Practice breakpoint, step over, and inspect variables. [VS Code debugging](https://code.visualstudio.com/docs/debugtest/debugging)
- Use the introductory example with `node:assert/strict`. [Node test runner](https://nodejs.org/api/test.html)

## Practice

In a copy of the CLI, temporarily change its divide-by-60 operation to divide by 100. Run `node --test`, trace the failing conversion in the debugger, and restore the correct result. Add a test for a boundary you care about.

**Finish check** · You can show the failing assertion, the faulty expression, and the passing assertion after the fix.

**If you get stuck** · If the breakpoint never triggers, check the exact file and runtime launched by the debugger.

## Continue

[08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [11 · Testing](../11-testing/README.md)

[All routes and modules](../../ROADMAP.md)
