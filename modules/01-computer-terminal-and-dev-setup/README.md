# 01 · Computer, terminal, and development setup

Open a project in an editor and run a JavaScript file from the terminal.

**Before you start** · A computer where you can install or run development tools.

## What the tools do

A terminal is the window where you type commands. A shell, such as PowerShell or Bash, reads those commands and starts programs. An editor saves source files. Node.js runs JavaScript outside the browser, and npm installs packages or runs scripts defined by a project. Git records changes to files. You can learn the terminal with only an editor and Node installed.

Use the [operating system setup guide](../../guides/setup-by-operating-system.md) to install the tools. Reopen your terminal, then check what the shell can find:

~~~text
node --version
npm --version
git --version
~~~

Each command should print a version. In Windows PowerShell, use `npm.cmd --version` if the PowerShell script wrapper is blocked.

## Find your way around a project

A shell has a current directory. A relative path, such as `./hello.js`, starts there. An absolute path starts at the filesystem root, such as `C:\Users\you\hello\hello.js` or `/home/you/hello/hello.js`. Quotes keep a path with spaces together as one argument.

| Task | PowerShell | macOS or Linux |
| --- | --- | --- |
| Show your current directory | `Get-Location` | `pwd` |
| List files and directories | `Get-ChildItem` | `ls` |
| Create a practice directory | `mkdir hello` | `mkdir hello` |
| Enter it | `cd hello` | `cd hello` |
| Go up one level | `cd ..` | `cd ..` |

## Run your first file

From your chosen workspace, create and enter `hello`. In your editor, create a file called `hello.js` in that directory and save this code:

~~~js
const name = 'Coding Club';
console.log('Hello from ' + name);
~~~

Run `node hello.js`. Node opens the file, evaluates the assignment, and prints `Hello from Coding Club`. The prompt returns after the program finishes. Change the name, save, and run again. The editor’s unsaved indicator is useful when the output still shows the old value.

## Read errors by layer

| Symptom | What to check |
| --- | --- |
| The shell cannot find `node` | Installation and PATH, the directories where the shell looks for commands. Reopen the terminal after setup. |
| Node cannot find `hello.js` | The current directory, exact filename, and file extension. Some editors or file managers may hide a final `.txt`. |
| Node reports `SyntaxError` | Read the filename and line number, then check the surrounding lines for a missing quote or bracket. |
| The terminal appears busy | A server or watcher may still be running. Press Ctrl+C to stop the current foreground process. |

**Check your understanding** · If `node --version` works but `node hello.js` reports a missing file, first list the current directory. You have already established that the shell can start Node.

## Practice

In the `hello.js` file you created, change the name to `Node`. Run it from a new terminal. Then remove one of the quotes, run it again, and use the reported filename and line number to find and fix the error.

**Finish check** · The file runs from a fresh terminal and prints `Hello from Node`. You can explain the difference between `node -v` and `node hello.js`.

**If you get stuck** · If the shell says the file is missing, list the current folder before reinstalling anything.

## Further reading

- Follow the section for your OS. [Editor setup](https://code.visualstudio.com/docs/getstarted/overview)
- Select the Node 26 LTS line and reopen your terminal after installing. [Node.js downloads](https://nodejs.org/en/download)

## Continue

[02 · Git and GitHub](../02-git-and-github/README.md), [03 · Programming fundamentals](../03-programming-fundamentals/README.md)

[All routes and modules](../../ROADMAP.md)
