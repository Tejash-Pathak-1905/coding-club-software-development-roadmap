# API lab

In this folder, run `node api.mjs`. Keep that terminal open and send requests from a second terminal.

**PowerShell**

```powershell
Invoke-RestMethod http://127.0.0.1:3000/tasks
Invoke-WebRequest http://127.0.0.1:3000/tasks -Method Post -ContentType application/json -Body '{"title":"Learn API routes"}' | Select-Object StatusCode, Content
Invoke-RestMethod http://127.0.0.1:3000/tasks
```

**macOS or Linux**

```bash
curl -i http://127.0.0.1:3000/tasks
curl -i -H 'Content-Type: application/json' -d '{"title":"Learn API routes"}' http://127.0.0.1:3000/tasks
curl -i http://127.0.0.1:3000/tasks
```

Now send a blank title and look for status 400. Add PATCH so JSON `{"done":true}` sent to `/tasks/1` updates the first task. Use the same request commands with `-Method Patch` in PowerShell or `-X PATCH` in curl. Return 404 when the ID is missing from the array. Restart the process and explain why the task is gone.

[Back to APIs](README.md)
