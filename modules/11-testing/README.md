# 11 · Testing

Choose an appropriate test for a behavior and read a failure.

**Before you start** · [04 · Debugging and code quality](../04-debugging-and-code-quality/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md)

## Choose the smallest test that protects the behavior

A unit test runs a small piece of code in isolation. An integration test checks two or more real parts together. A browser test checks whether a person can complete a workflow through the interface. The same task creation feature can be tested at all three levels, with each test answering a different question.

| Test | Example question |
| --- | --- |
| Unit | Does a helper reject a blank title and trim a valid title? |
| Integration | Do the HTTP route, session lookup, and database write produce the promised status and row? |
| Browser | Can a user sign in, create a task with the keyboard, and see it again after a refresh? |

## Write and read a unit test

Save this as `title.test.mjs` in a practice directory:

~~~js
import assert from 'node:assert/strict';
import { test } from 'node:test';

function normalizeTitle(value) {
  if (typeof value !== 'string') return null;
  const title = value.trim();
  return title.length > 0 ? title : null;
}

test('trims surrounding whitespace', () => {
  assert.equal(normalizeTitle('  Plan tests  '), 'Plan tests');
});

test('rejects a whitespace-only title', () => {
  assert.equal(normalizeTitle('   '), null);
});
~~~

Run `node --test title.test.mjs`. Each test arranges input, calls the function, and asserts the result. Temporarily remove `trim()`. The test runner should show the failing test names and expected and actual values. Restore the line and run again. Give tests names that describe the promise you want to protect.

## Exercise real boundaries

An HTTP integration test starts the app, sends requests, and inspects what comes back. Task Trail’s test signs in, creates a task, marks it complete, signs out, and confirms access is revoked. It uses a dedicated database so test writes cannot affect classroom or application data. Follow the [test setup](../../projects/02-full-stack-app/README.md#run-the-tests) to enable that test locally. If the run says it skipped the integration test, the output reflects unit coverage only.

For a browser check, start from a signed-out page. Use Tab, Enter, and Space to navigate, sign in, add a task, and toggle it. Reload the page and verify the new state. Automated browser tests can repeat this workflow. Find controls by their labels or roles where possible so a CSS refactor does not break the test.

**Check your understanding** · Calling the validation helper directly cannot tell you whether a write reached PostgreSQL. An integration test checks the app’s behavior across that boundary.

## Practice

Run the [CLI](../../projects/01-command-line-tool/README.md) tests or use the [capstone](../../projects/02-full-stack-app/README.md) tests. Add a regression for whitespace-only input or the exact length boundary. For a browser check, sign in and add a task with the keyboard, then refresh.

**Finish check** · You can make a test fail with a small deliberate local change and explain whether the test covered a function, an HTTP/database boundary, or a user journey.

**If you get stuck** · If database checks are marked skipped, set `TEST_DATABASE_URL` to a dedicated test database. See the capstone setup before running them.

## Further reading

- Read how to run tests and assert results. [Node test runner](https://nodejs.org/api/test.html)
- Optional. Read the first-test and locators examples before automating a browser workflow. [Playwright introduction](https://playwright.dev/docs/intro)

## Continue

[12 · Authentication and application security](../12-authentication-and-application-security/README.md), [14 · Continuous integration and delivery](../14-ci-cd/README.md)

[All routes and modules](../../ROADMAP.md)
