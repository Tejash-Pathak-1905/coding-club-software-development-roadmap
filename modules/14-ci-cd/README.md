# 14 · Continuous integration and delivery

Read an automated build and test run and understand the deployment gate.

**Before you start** · [02 · Git and GitHub](../02-git-and-github/README.md), [11 · Testing](../11-testing/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Understand workflow triggers, jobs, runners, steps, and logs.
2. Install locked dependencies with `npm ci`. Keep job-scoped test configuration separate from production credentials.
3. Run checks on pull requests and pushes to main. Connect a passing main-branch check to a deploy policy after the first release.

## Worked idea

CI runs the same checks for each change in a fresh environment. Continuous delivery keeps a passing change ready for release. Continuous deployment also sends a passing change to the target automatically.

## Resources

- Follow the event, runner, and step examples. [GitHub Actions quickstart](https://docs.github.com/en/actions/get-started/quickstart)
- Read the After CI Checks Pass option and its prerequisites. [Render deploys](https://render.com/docs/deploys)

## Practice

Read [the workflow](../../.github/workflows/ci.yml). Run `npm ci`, `npm run build`, and `npm test` locally in the capstone app. In your own GitHub practice repository, try a deliberate test failure on a branch. Inspect the pull request checks and locate the first failing step.

**Finish check** · You can explain when the workflow runs, where the test database comes from, and why a failing check should block a release.

**If you get stuck** · A locally skipped integration test can still fail in CI. Compare the job’s test database configuration with the capstone directions.

## Continue

[15 · Cloud deployment](../15-cloud-deployment/README.md)

[All routes and modules](../../ROADMAP.md)
