# Coding Club Software Development Roadmap

A hands-on curriculum for Coding Club members and mentors. Learn to build, test, deploy, and maintain a web application. The roadmap starts with your first terminal command and ends with a working release and a recovery drill. Every module has prerequisites, a short reading list, an exercise, and a finish check.

## Start here

| If you want to… | Open |
| --- | --- |
| Learn from scratch | [Set up your computer](modules/01-computer-terminal-and-dev-setup/README.md), then follow the [guided route](ROADMAP.md#guided-route). |
| Learn one skill | Pick a topic in the [module index](ROADMAP.md#module-index). Try its prerequisite finish checks and review any you find difficult. |
| Focus on frontend, backend, or deployment | Choose a [focused route](ROADMAP.md#focused-routes). |
| Understand your stack options | Read [Choosing a tech stack](guides/choosing-a-tech-stack.md). |

Use the repository alongside an editor and terminal. Read the main resource, build the exercise from the instructions, and use the finish check to decide when to move on. Use the [glossary](guides/glossary.md) whenever a term is unfamiliar.

## Use this in your coding club

Pick one module or project milestone for each meetup. Give everyone time to try the finish check independently, then pair up to compare solutions. Use the module prerequisites to help members join a session at the right level.

For project sessions, keep one small issue per feature and open a pull request for peer review. Rotate who drives, reviews, and demos the result so members practice explaining their choices as well as writing code.

## Build as you learn

| Project | What you make |
| --- | --- |
| [Study Time](projects/01-command-line-tool/README.md) | A dependency-free command-line app that totals study minutes. |
| [Task Trail](projects/02-full-stack-app/README.md) | A task tracker with React, an Express API, PostgreSQL, sessions, and tests. |
| [Deploy and operate](projects/03-deploy-and-operate/README.md) | A production build, passing CI, a hosted release if you choose, and a practice backup and restore. |

Use the [OS setup guide](guides/setup-by-operating-system.md) for Windows, macOS, and Linux. You can reach the final operations milestone entirely on your computer. GitHub exercises and the hosted deployment use separate accounts when you choose to do them.

[Contributing and updating resources](CONTRIBUTING.md)

## Publish your own copy

Open a terminal in this folder. If you downloaded the source archive, run `git init -b main`. Review the files with `git status --short`, then run `git add .` and `git diff --staged --stat`. Commit with `git commit -m "Add software development roadmap"`.

Create an empty repository on GitHub. Copy its remote URL, then run `git remote add origin YOUR_REPOSITORY_URL` and `git push -u origin main`. GitHub will then be able to run the included Actions workflow.
