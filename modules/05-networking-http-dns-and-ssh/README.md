# 05 · Networking, HTTP, DNS, and SSH

Trace a web request and connect to an authorized SSH host.

**Before you start** · [01 · Computer, terminal, and development setup](../01-computer-terminal-and-dev-setup/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Learn IP addresses, loopback, ports, and the difference between an address and a service.
2. Follow DNS resolution, TCP connection, TLS negotiation, and a basic HTTP request. Read the method, status code, headers, and body.
3. Understand SSH key pairs and host fingerprints. Practice only with a host you own or are authorized to access.

## Worked idea

`http://127.0.0.1:3000/` identifies a service on your machine. `https://example.com/` uses a name, normally port 443, and a TLS connection. A DNS lookup returns records, while HTTP returns a response from an application.

## Resources

- Read how clients and servers exchange requests and responses. [MDN overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- Follow a resolver lookup and learn what caching changes. [AWS introduction to DNS](https://aws.amazon.com/route53/what-is-dns/)
- Follow the key, agent, and connection-test sections if you use GitHub. [GitHub SSH guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

## Practice

Run `nslookup example.com` and `curl -i https://example.com` (`curl.exe` in Windows PowerShell). Then use the starter `http.mjs` in this folder and request `http://127.0.0.1:3000/`. If you have an authorized host, verify its fingerprint through a trusted source before connecting. A GitHub user can instead try `ssh -T git@github.com` after configuring a key and checking GitHub’s documented host fingerprint.

**Finish check** · Point out DNS output, an HTTP status and header, and the local port. For SSH, identify the host key and the key pair used to authenticate you.

**If you get stuck** · Connection refused usually means nothing is listening on that address and port. A TLS error happens before you get an HTTP response. Keep private keys private.

## Continue

[06 · Web fundamentals and accessibility](../06-web-fundamentals-and-accessibility/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md), [15 · Cloud deployment](../15-cloud-deployment/README.md)

[All routes and modules](../../ROADMAP.md)
