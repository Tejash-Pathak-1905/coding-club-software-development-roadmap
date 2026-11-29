# Set up your computer

Install a code editor, Git, and **Node.js 26 LTS**. Save your practice projects in a folder you own. PostgreSQL 17 and Docker are needed later, so you can add them when you reach the database and deployment modules.

| System | First setup |
| --- | --- |
| Windows | Use PowerShell, install Git for Windows and the Node Windows installer, then open a fresh terminal. Use `npm.cmd` if PowerShell blocks `npm.ps1`. Use `curl.exe` for the curl examples. |
| macOS | Use Terminal. Install Git using its macOS instructions and choose the Node macOS installer for your architecture. |
| Linux | Use your shell and install Git via your distribution's package manager. Choose an official Node installation method that supplies Node 26. Distribution packages may provide an older version. |

Verify with `git --version`, `node --version`, and `npm --version` (or `npm.cmd --version`). Close and reopen the terminal after installs so it picks up PATH changes. Keep Node, Git, and your working files in the same environment if you choose WSL. Running some commands in Windows and others in WSL can cause path, file permission, and port confusion.

| Task | PowerShell | macOS and Linux |
| --- | --- | --- |
| Print current folder | `Get-Location` | `pwd` |
| List files | `Get-ChildItem` | `ls` |
| Create a folder | `mkdir practice` | `mkdir practice` |
| Enter the folder | `cd practice` | `cd practice` |
| Return to its parent | `cd ..` | `cd ..` |
| Locate Node | `Get-Command node` | `command -v node` |
| Stop a running dev process | Ctrl+C | Ctrl+C |

Quote paths containing spaces. A command that uses a relative path looks from the terminal's current folder. The terminal in your editor may start in a different folder from a separate terminal window.

- Use the installation guide for your editor. [VS Code setup](https://code.visualstudio.com/docs/getstarted/overview)
- Install Git and then set your identity for practice commits. Choose the name and email you want to appear in commit history. [Git install](https://git-scm.com/install) · [First-time Git setup](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup)
- Download Node 26 LTS. npm comes with the Node installer. [Official Node downloads](https://nodejs.org/en/download)
- For the native database path, install PostgreSQL 17 and make the `psql` command available. [PostgreSQL downloads](https://www.postgresql.org/download/)
- When you reach Compose, start Docker Desktop or the Docker Engine and verify both `docker version` and `docker compose version`. [Docker installation](https://docs.docker.com/get-docker/)

[Return to module 01](../modules/01-computer-terminal-and-dev-setup/README.md)
