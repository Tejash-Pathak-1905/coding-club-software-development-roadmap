# 02 · Git and GitHub

Track a small change and review it through a GitHub pull request.

**Before you start** · [01 · Computer, terminal, and development setup](../01-computer-terminal-and-dev-setup/README.md)

## Follow a file from edit to commit

Git stores the history of a project in its repository. Your **working tree** is the set of files you edit. The **staging area** holds the version you intend to commit, and a **commit** records that snapshot with a message. GitHub hosts repositories and adds tools for reviewing and discussing changes.

In a fresh practice directory, run `git init -b main` and create a `README.md` in your editor with one heading. Then run:

~~~sh
git status --short
git add README.md
git diff --staged
git commit -m "Add practice README"
~~~

The first command should show `?? README.md`. Staging makes the file part of the next snapshot. After the commit, edit the heading and run `git diff` to see the unstaged edits. If you stage a file and edit it again, the staged and unstaged versions can differ. Check both diffs before you commit. If Git asks for an identity, set `git config user.name "Your Name"` and `git config user.email "your-email@example.com"` in the practice repository.

## Branch and merge

A branch is a movable name for a commit. Switching branches changes which history you are working on. Launch this example from a clean working tree, then make and save the called-for edit before committing:

~~~sh
git switch -c docs/usage
# In your editor, add a short usage line to README.md.
git add README.md
git commit -m "Explain how to use the example"
git switch main
git merge docs/usage
git log --oneline --graph --all
~~~

With no intervening changes on `main`, Git can move `main` directly to the new commit. If two branches changed the same lines, Git may ask you to resolve a conflict. Open the flagged file, choose the combined content, remove the conflict markers, stage the result, and finish the merge with `git commit`. Review `git status` before and after resolving it.

## Connect a local repository to GitHub

A remote is a named URL. In a separate, empty GitHub practice repository, copy its URL and run `git remote add origin YOUR_PRACTICE_URL` and `git push -u origin main`. The `-u` option records which remote branch local `main` tracks. `git fetch` updates your view of remote branches. `git pull` fetches and integrates changes into the current branch.

A pull request compares a source branch with a target branch. It shows the diff and gives reviewers a place to comment before a merge. For a practice PR, create and push a new branch from `main`, then select that branch as the source. Before pushing any practice repo, use `git status` and `git diff --staged` to keep secrets and generated files out of the commit.

**Check your understanding** · Saving a file changes the working tree. Staging records what the next commit will contain. Pushing transfers commits Git has already made.

## Practice

Continue from the local example. Create a fresh branch, add a sentence to the README, and stage it. Edit that sentence again without staging. Compare `git diff` and `git diff --staged`, then stage the final version and commit it. If you have a GitHub account, push the new branch to your practice repository and compare it with `main` in a pull request.

**Finish check** · `git log --oneline --all --graph` shows both commits. You can explain the difference between a commit, a branch, a remote, and a pull request.

**If you get stuck** · An identity error means you need to set `user.name` and `user.email` in Git. Use `git status` before staging, and keep `.env` files and credentials out of history.

## Further reading

- Read Git Basics and skim Basic Branching and Merging. [Pro Git](https://git-scm.com/book/en/v2)
- Complete Introduction to GitHub in a practice repository. [GitHub Skills](https://skills.github.com/)
- Optional walkthrough of Git and GitHub basics. [GitHub beginner video](https://www.youtube.com/watch?v=r8jQ9hVA2qs)

## Continue

[03 · Programming fundamentals](../03-programming-fundamentals/README.md), [14 · Continuous integration and delivery](../14-ci-cd/README.md)

[All routes and modules](../../ROADMAP.md)
