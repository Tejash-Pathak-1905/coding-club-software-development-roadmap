# Choosing a tech stack

A tech stack is the set of languages and tools used to build and run an application. Start by deciding who will use the app and where it will run. Then choose its interface, server runtime, data storage, and deployment target.

| What you want to build | Typical starting point | Concepts you reuse |
| --- | --- | --- |
| Static site | HTML, CSS, and JavaScript on a static host | Accessibility, Git, DNS, TLS |
| Interactive web app | React or Vue in the browser, Express or another API framework, PostgreSQL | HTTP, browser state, validation, SQL, CI |
| Server-rendered web app | Django, Rails, Spring Boot, or ASP.NET Core | Routing, templates, sessions, SQL, deployment |
| API or automation | Node.js, Python, Java, C#, or Go | Functions, files, HTTP, tests, logging |
| Mobile app | Kotlin for Android, Swift for Apple platforms, or React Native for a shared codebase | UI state, APIs, testing, release management |
| Desktop app | A platform-native toolkit or a cross-platform toolkit such as Electron | Events, packaging, permissions, updates |
| Data pipeline or embedded app | Python and SQL for data workflows, C/C++ or Rust for hardware contexts | Testing, debugging, version control, observability |

The reference app uses **JavaScript**, **React with Vite**, **Node.js with Express**, and **PostgreSQL**. It serves a browser UI and a JSON API from one origin in production. Docker Compose provides repeatable local environments, GitHub Actions runs checks, and the optional walkthrough deploys to Render.

## Understand the language and its tools

JavaScript and Python let you start with a script and discover many type errors when code runs. TypeScript, Java, Go, and C# add static checks before the program runs. Static checks catch some mismatched inputs early. Tests still verify whether the program behaves as intended. JavaScript uses a runtime such as Node or the browser, while Java typically compiles to bytecode that the JVM runs. Look up how your chosen language runs code before picking a deployment target.

Learn one language deeply enough to write functions, work with collections, handle errors, and test a small app. Then compare how a second language expresses the same CLI or API. In the reference app, npm reads `package.json` for declared packages and scripts. `npm install` can update selections in `package-lock.json`. `npm ci` installs the locked versions and fails if the manifest and lockfile disagree. Use `npm run` to see the project's named scripts.

## How to compare alternatives

1. Identify requirements such as mobile access, offline use, login, relational data, and external integrations.
2. Check what you and your team can maintain. Look for good docs, a supported runtime version, and an easy test story.
3. Compare how you will deploy, back up, monitor, and pay for the system. Prefer the simplest setup that meets the project's needs.
4. Build one small feature end to end before committing. Implement a form, validate it on the server, save it, and read it back.

If you choose another language, keep the roadmap's learning outcomes. Replace the JavaScript CLI exercise with a CLI in your language, keep the same API contract and SQL lab, and use your ecosystem's test and build commands.

[Return to the roadmap](../ROADMAP.md)
