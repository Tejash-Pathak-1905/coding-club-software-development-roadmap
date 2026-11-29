# 13 · Local deployment, Docker, and Compose

Run a local service, then explain how its container image and Compose services fit together.

**Before you start** · [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. First run the app and database as normal local processes. Learn bind addresses, ports, and environment configuration.
2. Read a Dockerfile as image build instructions. Distinguish an image from a running container.
3. Use Compose for app and database services. Trace host ports, service DNS names, health checks, and the database volume.

## Worked idea

A host port and a container port belong to different network contexts. Compose lets the app reach PostgreSQL using `db:5432`. The browser on your host reaches the published app through `127.0.0.1:3000`.

## Resources

- Follow the container and image introductions. [Docker Get Started](https://docs.docker.com/learn/)
- Read service startup, inspection, and stopping. [Docker Compose quickstart](https://docs.docker.com/compose/gettingstarted/)

## Practice

For a dependency-free localhost refresher, start [the networking server](../05-networking-http-dns-and-ssh/http.mjs) and stop it when done. Next use the [capstone Compose instructions](../../projects/02-full-stack-app/README.md#run-everything-with-docker). Run `docker compose ps` and `docker compose logs app`. Add a task, bring the stack down, start it again, and sign in.

**Finish check** · The app responds on port 3000 and the saved task is still present after restarting Compose. You can explain why `db` works inside Compose and `127.0.0.1` refers to the current container.

**If you get stuck** · Stop any earlier API or database using ports 3000 or 5432. Run `docker compose config --quiet` to validate configuration without printing interpolated secrets.

## Continue

[14 · Continuous integration and delivery](../14-ci-cd/README.md), [15 · Cloud deployment](../15-cloud-deployment/README.md), [16 · Observability and maintenance](../16-observability-and-maintenance/README.md)

[All routes and modules](../../ROADMAP.md)
