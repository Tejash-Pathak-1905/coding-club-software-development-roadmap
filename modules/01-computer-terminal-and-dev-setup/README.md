# 01 · Computer, terminal, and development setup

Open a project in an editor and run a JavaScript file from the terminal.

**Before you start** · A computer where you can install or run development tools. Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Install an editor, Git, and Node.js 26 LTS using the OS guide.
2. Distinguish a shell from an editor. Practice absolute and relative paths, the current directory, and command output.
3. Run a script with Node and read the file and line number of a syntax error. Learn what PATH does when the shell cannot find a command.

## Worked idea

The terminal runs commands relative to its current folder. If `node hello.js` cannot find the file, check the folder first. If the shell cannot find `node` itself, check the installation or PATH. Those failures come from different layers.

## Resources

- Follow the section for your OS. [Editor setup](https://code.visualstudio.com/docs/getstarted/overview)
- Select the Node 26 LTS line and reopen your terminal after installing. [Node.js downloads](https://nodejs.org/en/download)

## Practice

Use the [OS setup guide](../../guides/setup-by-operating-system.md). Make a folder named `hello`, create `hello.js` in your editor, and put `console.log('Hello from Node');` in the file. In that folder run `node hello.js`. Break a quote and fix it after reading the error.

**Finish check** · The file runs from a fresh terminal and prints `Hello from Node`. You can explain the difference between `node -v` and `node hello.js`.

**If you get stuck** · If the shell says the file is missing, list the current folder before reinstalling anything.

## Continue

[02 · Git and GitHub](../02-git-and-github/README.md), [03 · Programming fundamentals](../03-programming-fundamentals/README.md)

[All routes and modules](../../ROADMAP.md)
