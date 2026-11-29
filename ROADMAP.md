# Coding Club Roadmap

Follow this route on your own or use the milestones to plan club sessions.

## Guided route

| Milestone | Modules | Show what you learned |
| --- | --- | --- |
| Write and share a program | [01](modules/01-computer-terminal-and-dev-setup/README.md) → [02](modules/02-git-and-github/README.md) → [03](modules/03-programming-fundamentals/README.md) → [04](modules/04-debugging-and-code-quality/README.md) | The [CLI project](projects/01-command-line-tool/README.md) runs from a fresh terminal, handles invalid input, and has passing tests. |
| Build a browser-to-database app | [05](modules/05-networking-http-dns-and-ssh/README.md) → [06](modules/06-web-fundamentals-and-accessibility/README.md) → [07](modules/07-frontend-development/README.md) → [08](modules/08-backend-development-and-apis/README.md) → [09](modules/09-databases-and-sql/README.md) → [10](modules/10-full-stack-integration/README.md) | [Task Trail](projects/02-full-stack-app/README.md) saves a task and shows it again after a browser refresh. Trace the request to its SQL query. |
| Run and verify it locally | [11](modules/11-testing/README.md) → [12](modules/12-authentication-and-application-security/README.md) → [13](modules/13-local-deployment-docker-and-compose/README.md) | Account access is checked, unit and integration tests run, and a task survives a Compose restart. |
| Ship and maintain it | [14](modules/14-ci-cd/README.md) → [15](modules/15-cloud-deployment/README.md) → [16](modules/16-observability-and-maintenance/README.md) | Run the release checks, verify the production build, then perform a health recovery and restore drill. [Operations project](projects/03-deploy-and-operate/README.md) |

A first pass through a module can fit into a short session. Give yourself additional sessions for debugging and projects. Move on when you can reproduce the finish check with the instructions closed.

## Focused routes

| Route | Suggested order | Starting point |
| --- | --- | --- |
| Frontend | [06](modules/06-web-fundamentals-and-accessibility/README.md) → [07](modules/07-frontend-development/README.md) → [10](modules/10-full-stack-integration/README.md) → [11](modules/11-testing/README.md) | Know JavaScript functions and arrays or start at [03](modules/03-programming-fundamentals/README.md). The React module includes a starter. |
| Backend | [05](modules/05-networking-http-dns-and-ssh/README.md) → [08](modules/08-backend-development-and-apis/README.md) → [09](modules/09-databases-and-sql/README.md) → [11](modules/11-testing/README.md) → [12](modules/12-authentication-and-application-security/README.md) | Know JavaScript functions and async/await. Begin with the independent API and SQL labs. |
| Deployment | [05](modules/05-networking-http-dns-and-ssh/README.md) → [13](modules/13-local-deployment-docker-and-compose/README.md) → [14](modules/14-ci-cd/README.md) → [15](modules/15-cloud-deployment/README.md) → [16](modules/16-observability-and-maintenance/README.md) | Know basic Git and APIs. Use the included Task Trail app and review Git or testing as each module points you there. |

## Module index

| Module | Review first if needed |
| --- | --- |
| [01 · Computer, terminal, and development setup](modules/01-computer-terminal-and-dev-setup/README.md) | Start here |
| [02 · Git and GitHub](modules/02-git-and-github/README.md) | [01](modules/01-computer-terminal-and-dev-setup/README.md) |
| [03 · Programming fundamentals](modules/03-programming-fundamentals/README.md) | [01](modules/01-computer-terminal-and-dev-setup/README.md) |
| [04 · Debugging and code quality](modules/04-debugging-and-code-quality/README.md) | [03](modules/03-programming-fundamentals/README.md) |
| [05 · Networking, HTTP, DNS, and SSH](modules/05-networking-http-dns-and-ssh/README.md) | [01](modules/01-computer-terminal-and-dev-setup/README.md) |
| [06 · Web fundamentals and accessibility](modules/06-web-fundamentals-and-accessibility/README.md) | [03](modules/03-programming-fundamentals/README.md), [05](modules/05-networking-http-dns-and-ssh/README.md) |
| [07 · Frontend development with React](modules/07-frontend-development/README.md) | [03](modules/03-programming-fundamentals/README.md), [06](modules/06-web-fundamentals-and-accessibility/README.md) |
| [08 · Backend development and APIs](modules/08-backend-development-and-apis/README.md) | [03](modules/03-programming-fundamentals/README.md), [05](modules/05-networking-http-dns-and-ssh/README.md) |
| [09 · Databases and SQL](modules/09-databases-and-sql/README.md) | [03](modules/03-programming-fundamentals/README.md) |
| [10 · Full-stack integration](modules/10-full-stack-integration/README.md) | [07](modules/07-frontend-development/README.md), [08](modules/08-backend-development-and-apis/README.md), [09](modules/09-databases-and-sql/README.md) |
| [11 · Testing](modules/11-testing/README.md) | [04](modules/04-debugging-and-code-quality/README.md), [08](modules/08-backend-development-and-apis/README.md) |
| [12 · Authentication and application security](modules/12-authentication-and-application-security/README.md) | [08](modules/08-backend-development-and-apis/README.md), [09](modules/09-databases-and-sql/README.md) |
| [13 · Local deployment, Docker, and Compose](modules/13-local-deployment-docker-and-compose/README.md) | [05](modules/05-networking-http-dns-and-ssh/README.md), [08](modules/08-backend-development-and-apis/README.md) |
| [14 · Continuous integration and delivery](modules/14-ci-cd/README.md) | [02](modules/02-git-and-github/README.md), [11](modules/11-testing/README.md) |
| [15 · Cloud deployment](modules/15-cloud-deployment/README.md) | [05](modules/05-networking-http-dns-and-ssh/README.md), [13](modules/13-local-deployment-docker-and-compose/README.md), [14](modules/14-ci-cd/README.md) |
| [16 · Observability and maintenance](modules/16-observability-and-maintenance/README.md) | [09](modules/09-databases-and-sql/README.md), [13](modules/13-local-deployment-docker-and-compose/README.md) |

## Where to go next

Choose an area based on what you want to build. For a larger web app, study TypeScript, CSS architecture, identity providers, and performance profiling. For backend systems, add concurrency, caching, queues, and API versioning. For infrastructure, learn infrastructure as code, deployment strategies, and orchestration when you have several services to manage. Mobile, desktop, data engineering, and embedded software are separate paths built on many of the same fundamentals. See the [stack guide](guides/choosing-a-tech-stack.md) for their starting points.

[Back to the repository home](README.md)
