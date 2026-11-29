# 02 · Git and GitHub

Track a small change and review it through a GitHub pull request.

**Before you start** · [01 · Computer, terminal, and development setup](../01-computer-terminal-and-dev-setup/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Learn the working tree, staging area, and commit history with `git status` and `git diff`.
2. Create branches and compare commits. Learn to resolve a small conflict in a practice repo.
3. Use a remote to push and pull changes. In a practice repository, use a pull request to describe a change, review the diff, and merge it.

## Worked idea

`git diff` shows edits you have yet to stage. `git diff --staged` shows what the next commit will record. A branch is a name pointing to a commit, so switching branches changes which snapshot your working files follow.

## Resources

- Read Git Basics and skim Basic Branching and Merging. [Pro Git](https://git-scm.com/book/en/v2)
- Complete Introduction to GitHub in a practice repository. [GitHub Skills](https://skills.github.com/)
- Optional walkthrough of Git and GitHub basics. [GitHub beginner video](https://www.youtube.com/watch?v=r8jQ9hVA2qs)

## Practice

In a disposable folder run `git init -b main`. Create a README, stage it with `git add README.md`, inspect `git diff --staged`, and commit it. Use `git switch -c docs/usage` to edit the README on a branch and commit again. If you have a GitHub account, push both branches to an empty practice repo and open a pull request.

**Finish check** · `git log --oneline --all --graph` shows both commits. You can explain the difference between a commit, a branch, a remote, and a pull request.

**If you get stuck** · An identity error means you need to set `user.name` and `user.email` in Git. Use `git status` before staging, and keep `.env` files and credentials out of history.

## Continue

[03 · Programming fundamentals](../03-programming-fundamentals/README.md), [14 · Continuous integration and delivery](../14-ci-cd/README.md)

[All routes and modules](../../ROADMAP.md)
