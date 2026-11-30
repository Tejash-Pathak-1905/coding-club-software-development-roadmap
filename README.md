# Coding Club Software Development Roadmap

A hands-on curriculum for Coding Club members and mentors. Learn to build, test, deploy, and maintain a web application. The roadmap starts with your first terminal command and ends with a working release and a recovery drill. Each module teaches the concepts in its own README with worked examples and a practice exercise. Further reading is available at the end of each lesson.

## Start here

| If you want to… | Open |
| --- | --- |
| Learn from scratch | [Set up your computer](modules/01-computer-terminal-and-dev-setup/README.md), then follow the [guided route](ROADMAP.md#guided-route). |
| Learn one skill | Pick a topic in the [module index](ROADMAP.md#module-index). Try its prerequisite finish checks and review any you find difficult. |
| Focus on frontend, backend, or deployment | Choose a [focused route](ROADMAP.md#focused-routes). |
| Understand your stack options | Read [Choosing a tech stack](guides/choosing-a-tech-stack.md). |

Use the repository alongside an editor and terminal. Read the lesson, try its examples and exercise, and use the finish check to decide when to move on. Use the [glossary](guides/glossary.md) whenever a term is unfamiliar.

## Repository guide

| Folder | What it contains |
| --- | --- |
| [`modules/`](#modules) | Sixteen self-contained lessons with explanations, worked examples, exercises, troubleshooting, and optional resources. |
| [`projects/`](#projects) | Three hands-on projects, from a JavaScript CLI to a deployed web app and recovery drill. |
| [`guides/`](guides/) | [OS setup](guides/setup-by-operating-system.md) for Windows, macOS, and Linux, a [tech-stack comparison](guides/choosing-a-tech-stack.md), and a [glossary](guides/glossary.md). |
| [`.github/workflows/`](.github/workflows/) | The [CI workflow](.github/workflows/ci.yml), which provisions a PostgreSQL test database, builds the capstone, and runs automated tests. |

### Modules

Start with the README inside the module you want to study. Use the [roadmap](ROADMAP.md) for the recommended order and prerequisites across modules.

| Folder | What you’ll find |
| --- | --- |
| [`01-computer-terminal-and-dev-setup/`](modules/01-computer-terminal-and-dev-setup/README.md) | Editor and terminal setup, file paths, and your first Node.js script. |
| [`02-git-and-github/`](modules/02-git-and-github/README.md) | Staging, commits, branches, remotes, and a GitHub practice workflow. |
| [`03-programming-fundamentals/`](modules/03-programming-fundamentals/README.md) | JavaScript values, control flow, functions, modules, and async code, with a CLI exercise. |
| [`04-debugging-and-code-quality/`](modules/04-debugging-and-code-quality/README.md) | Reproducing a bug, reading stack traces, using breakpoints, and writing a regression test. |
| [`05-networking-http-dns-and-ssh/`](modules/05-networking-http-dns-and-ssh/README.md) | Ports, DNS, HTTP, TLS, and SSH, with a runnable [local HTTP server](modules/05-networking-http-dns-and-ssh/http.mjs). |
| [`06-web-fundamentals-and-accessibility/`](modules/06-web-fundamentals-and-accessibility/README.md) | Semantic HTML, responsive CSS, browser events, labels, and keyboard navigation. |
| [`07-frontend-development/`](modules/07-frontend-development/README.md) | React components, props, state, and forms, with a Vite [`starter/`](modules/07-frontend-development/starter/README.md) folder and an `App.jsx` exercise. |
| [`08-backend-development-and-apis/`](modules/08-backend-development-and-apis/README.md) | HTTP routes, JSON, validation, and status codes, with a [standalone API lab](modules/08-backend-development-and-apis/lab.md). |
| [`09-databases-and-sql/`](modules/09-databases-and-sql/README.md) | PostgreSQL tables, keys, joins, and transactions, with a [SQL lab](modules/09-databases-and-sql/lab.md) and seed script. |
| [`10-full-stack-integration/`](modules/10-full-stack-integration/README.md) | A browser-to-database walkthrough using React, the Vite proxy, Express, and PostgreSQL. |
| [`11-testing/`](modules/11-testing/README.md) | Unit, integration, and browser testing exercises using the CLI and capstone. |
| [`12-authentication-and-application-security/`](modules/12-authentication-and-application-security/README.md) | Authentication and authorization, session cookies, logout, and defensive input handling. |
| [`13-local-deployment-docker-and-compose/`](modules/13-local-deployment-docker-and-compose/README.md) | Running the app on localhost and using Docker images, ports, health checks, and volumes. |
| [`14-ci-cd/`](modules/14-ci-cd/README.md) | GitHub Actions triggers, jobs, build and test logs, and deployment gates. |
| [`15-cloud-deployment/`](modules/15-cloud-deployment/README.md) | Managed hosting, environment variables, HTTPS, and a Render deployment exercise. |
| [`16-observability-and-maintenance/`](modules/16-observability-and-maintenance/README.md) | Logs, metrics, traces, health checks, and practice with recovery, rollback, and restore. |

### Projects

| Folder | What it contains |
| --- | --- |
| [`01-command-line-tool/`](projects/01-command-line-tool/README.md) | Study Time, a dependency-free JavaScript CLI. The [`solution/`](projects/01-command-line-tool/solution/) folder contains the completed program and tests. |
| [`02-full-stack-app/`](projects/02-full-stack-app/README.md) | Task Trail, a React, Express, and PostgreSQL task tracker. The project README explains how to build it in stages, run it, and test it. |
| [`03-deploy-and-operate/`](projects/03-deploy-and-operate/README.md) | A step-by-step production build, an optional Render deployment, and drills for outage recovery, backup restore, and rollback. |

Task Trail’s [`app/`](projects/02-full-stack-app/app/) contains its npm configuration, Vite setup, Dockerfile, and Compose file. Its subfolders hold the application code and tests.

| App subfolder | What it contains |
| --- | --- |
| [`src/`](projects/02-full-stack-app/app/src/) | React screens, UI state, API calls, and styles. |
| [`server/`](projects/02-full-stack-app/app/server/) | Express routes, session handling, validation, and the PostgreSQL connection. |
| [`server/migrations/`](projects/02-full-stack-app/app/server/migrations/) | SQL that creates the task and session tables. |
| [`test/`](projects/02-full-stack-app/app/test/) | Validation unit tests and a database-backed HTTP integration test. |
| [`public/`](projects/02-full-stack-app/app/public/) | The browser tab icon served with the app. |

You can complete the final operations milestone on your computer. The GitHub and hosted deployment exercises are optional.
