# 14 · Continuous integration and delivery

Read an automated build and test run and understand the deployment gate.

**Before you start** · [02 · Git and GitHub](../02-git-and-github/README.md), [11 · Testing](../11-testing/README.md)

## From a commit to a check result

Continuous integration (CI) runs the same checks against each change in a reproducible environment. A **workflow** defines when to run. A **job** groups steps that run on one **runner**, and a **step** executes a command or a reusable action. In this repository, a pull request or a push to `main` starts the CI workflow.

Continuous **delivery** keeps passing changes ready to release. Continuous **deployment** releases them automatically. The workflow here verifies the code. A deployment provider can use the check result as a gate before releasing a change.

## Read this repository’s workflow

Open [ci.yml](../../.github/workflows/ci.yml). Read it in this order:

| Section | What happens |
| --- | --- |
| `on` | GitHub starts a run for pull requests and pushes to `main`. |
| `jobs.test.runs-on` | The test job uses a fresh Ubuntu runner. |
| `services.postgres` | A PostgreSQL service starts with disposable test credentials and a health check. |
| `env.TEST_DATABASE_URL` | The integration test uses the disposable database. |
| `steps` | Check out the code, configure Node, install locked dependencies, build the app, and run the capstone and CLI tests. |

`npm ci` installs the dependency versions in the lockfile and fails if they disagree with `package.json`. `npm run build` checks that the React assets compile. `npm test` runs the app’s unit and integration checks. The CLI test runs from the repository root as a separate step. Each failing step has its own exit code and logs.

## Diagnose and rehearse a failure

From the capstone’s `app/` directory, run the same basic checks:

~~~sh
npm ci
npm run build
npm test
~~~

If the local run skips the integration test, use the [test database instructions](../../projects/02-full-stack-app/README.md#run-the-tests). On Windows use `npm.cmd` if the PowerShell wrapper is blocked.

A build error usually points to a code import, syntax issue, or dependency. A test error usually identifies a behavior and an expected value. A service startup error points to a dependency such as PostgreSQL. Open the failed job and find the first substantive error before changing anything. If you can reproduce it locally with the same command and configuration, test the fix there before rerunning CI.

**Check your understanding** · CI provisions its own database because a check must keep working without access to a developer’s laptop or a live production database.

## Practice

Read [the workflow](../../.github/workflows/ci.yml). Run `npm ci`, `npm run build`, and `npm test` locally in the capstone app. In your own GitHub practice repository, try a deliberate test failure on a branch. Inspect the pull request checks and locate the first failing step.

**Finish check** · You can explain when the workflow runs, where the test database comes from, and why a failing check should block a release.

**If you get stuck** · A locally skipped integration test can still fail in CI. Compare the job’s test database configuration with the capstone directions.

## Further reading

- Follow the event, runner, and step examples. [GitHub Actions quickstart](https://docs.github.com/en/actions/get-started/quickstart)
- Read the After CI Checks Pass option and its prerequisites. [Render deploys](https://render.com/docs/deploys)

## Continue

[15 · Cloud deployment](../15-cloud-deployment/README.md)

[All routes and modules](../../ROADMAP.md)
