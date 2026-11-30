# 13 · Local deployment, Docker, and Compose

Run a local service, then explain how its container image and Compose services fit together.

**Before you start** · [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md)

## Run locally before adding containers

A service runs as a process and listens on an address and port. The capstone can run as a Node.js process on `127.0.0.1:3000` with PostgreSQL on the same computer. A native setup makes the application’s dependencies visible. The app needs a database connection, a listening port, and a passphrase from environment configuration.

An **image** packages the runtime, code, and default startup instructions. A **container** is a running instance of an image. A **Dockerfile** describes how to build an image. In Task Trail, one stage compiles the React frontend, then a runtime stage copies the build output and installs the API’s production dependencies. [Read the Dockerfile](../../projects/02-full-stack-app/app/Dockerfile)

## Read the Compose configuration

Compose starts related services and assigns them a shared network. In the Task Trail project, `app` runs Express and `db` runs PostgreSQL. The app container connects to `db:5432`, where `db` is the database's hostname on the Compose network. Inside the app container, `127.0.0.1` refers to the app container itself.

| Configuration | What it does |
| --- | --- |
| `build: .` | Build the app image from the Dockerfile in the app directory. |
| `127.0.0.1:3000:3000` under `ports` | Publish host port `3000` on loopback and forward it to container port `3000`. |
| `condition: service_healthy` | Start the app after the database’s configured readiness check passes. |
| `task-data:/var/lib/postgresql/data` | Put database files in a named volume, which can outlive the database container. |

The app listens on `0.0.0.0` inside its container so traffic forwarded by Docker can reach it. The published host port still binds only to host loopback. A process can listen inside a container without publishing a port to the host. [Read compose.yaml](../../projects/02-full-stack-app/app/compose.yaml)

## Walk through a local run

In the capstone’s `app/` directory, start Docker and set a practice passphrase in your local `.env` file as described in [the app setup](../../projects/02-full-stack-app/README.md#run-locally). Stop competing local processes on ports `3000` and `5432`. Then run:

~~~sh
docker compose config --quiet
docker compose up --build -d --wait
docker compose ps
docker compose logs --tail 20 app
~~~

Open `http://127.0.0.1:3000/api/health` in the browser. Expect a success response if the app can query PostgreSQL. Sign in on the main page and add a task before testing a restart. `docker compose down` removes the service containers and their network while keeping the named volume. Start the stack again and sign in to find the task.

**Check your understanding** · A container can be replaced while its data survives because PostgreSQL writes to a named volume outside that container’s writable layer.

## Practice

For a dependency-free localhost refresher, start [the networking server](../05-networking-http-dns-and-ssh/http.mjs) and stop it when done. Next use the [capstone Compose instructions](../../projects/02-full-stack-app/README.md#run-everything-with-docker). Run `docker compose ps` and `docker compose logs app`. Add a task, bring the stack down, start it again, and sign in.

**Finish check** · The app responds on port 3000 and the saved task is still present after restarting Compose. You can explain why `db` works inside Compose and `127.0.0.1` refers to the current container.

**If you get stuck** · Stop any earlier API or database using ports 3000 or 5432. Run `docker compose config --quiet` to validate configuration without printing interpolated secrets.

## Further reading

- Follow the container and image introductions. [Docker Get Started](https://docs.docker.com/learn/)
- Read service startup, inspection, and stopping. [Docker Compose quickstart](https://docs.docker.com/compose/gettingstarted/)

## Continue

[14 · Continuous integration and delivery](../14-ci-cd/README.md), [15 · Cloud deployment](../15-cloud-deployment/README.md), [16 · Observability and maintenance](../16-observability-and-maintenance/README.md)

[All routes and modules](../../ROADMAP.md)
