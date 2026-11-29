# 11 · Testing

Choose an appropriate test for a behavior and read a failure.

**Before you start** · [04 · Debugging and code quality](../04-debugging-and-code-quality/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Start with pure unit tests for input validation, including edge cases.
2. Use integration tests for HTTP responses and database effects with a disposable database.
3. Use a keyboard or browser test for a high-value user journey. Keep test data isolated and assertions focused on observable behavior.

## Worked idea

A unit test can check a function without requiring a server. An integration test can check that a route, validation, and database agree. A browser test asks whether someone can complete the same flow through the actual page.

## Resources

- Read how to run tests and assert results. [Node test runner](https://nodejs.org/api/test.html)
- Optional. Read the first-test and locators examples before automating a browser workflow. [Playwright introduction](https://playwright.dev/docs/intro)

## Practice

Run the [CLI](../../projects/01-command-line-tool/README.md) tests or use the [capstone](../../projects/02-full-stack-app/README.md) tests. Add a regression for whitespace-only input or the exact length boundary. For a browser check, sign in and add a task with the keyboard, then refresh.

**Finish check** · You can make a test fail with a small deliberate local change and explain whether the test covered a function, an HTTP/database boundary, or a user journey.

**If you get stuck** · If database checks are marked skipped, set `TEST_DATABASE_URL` to a dedicated test database. See the capstone setup before running them.

## Continue

[12 · Authentication and application security](../12-authentication-and-application-security/README.md), [14 · Continuous integration and delivery](../14-ci-cd/README.md)

[All routes and modules](../../ROADMAP.md)
