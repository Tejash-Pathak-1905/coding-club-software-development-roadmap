# 05 · Networking, HTTP, DNS, and SSH

Trace a web request and connect to an authorized SSH host.

**Before you start** · [01 · Computer, terminal, and development setup](../01-computer-terminal-and-dev-setup/README.md)

## Addresses, names, and ports

An IP address identifies a network endpoint. A port identifies a listening service at that address. In `http://127.0.0.1:3000/`, `127.0.0.1` is IPv4 loopback, `3000` is the port, and `/` is the path. Loopback traffic stays on the current machine or container. A process bound to loopback only accepts connections from that network environment.

A hostname such as `example.com` is easier to remember than an address. A DNS resolver looks up records for the name. An `A` record supplies an IPv4 address, an `AAAA` record supplies an IPv6 address, and a `CNAME` points one name to another. Resolvers can cache answers for a period set by the record. When a domain changes, different clients may briefly use different cached answers.

## Follow an HTTP request

For a typical HTTPS exchange over TCP, the browser resolves the name, connects to the server’s port (usually `443`), and negotiates TLS before exchanging HTTP. TLS encrypts the traffic and lets the browser verify the server’s identity using its certificate. HTTP supplies the method, path, headers, and body. The server replies with a status, its own headers, and optionally a body.

Try this with the included [HTTP server](http.mjs). From this module folder, run `node http.mjs`. Leave that process running. In another terminal run:

~~~sh
curl -i http://127.0.0.1:3000/
~~~

On Windows PowerShell, use `curl.exe` instead. The response includes `200 OK`, a `Content-Type` header, and `Hello over HTTP!`. Stop the server with Ctrl+C and repeat the request. A connection error means you never received an HTTP response. A `404` means a server answered but could not find the requested resource.

| Result | First layer to inspect |
| --- | --- |
| Name cannot be resolved | DNS spelling, records, or resolver. |
| Connection refused | Whether a process is listening at the address and port. |
| Certificate mismatch | The requested hostname and the server’s TLS certificate. |
| HTTP `500` | The application logs and its dependencies. |

## Understand an SSH connection

SSH is a secure protocol for remote terminal access and Git transport. The server has a **host key** that helps you verify which server you reached. If you authenticate with a key pair, you keep the private key on your computer and register the corresponding public key with the service. The private key stays local during authentication. For a first connection, compare the presented host fingerprint with a trusted published value or one provided by your administrator. A changed fingerprint needs investigation.

On a system you own or are authorized to use, `ssh user@hostname` asks the remote host to authenticate that account. Commands entered after a successful interactive login run on the remote machine. Use `exit` to close the remote session.

**Check your understanding** · DNS supplies an address. A TCP connection reaches a listener. HTTP status codes only appear after the connection succeeds and a server sends an HTTP response.

## Practice

Run `nslookup example.com` and `curl -i https://example.com` (`curl.exe` in Windows PowerShell). Then use the starter `http.mjs` in this folder and request `http://127.0.0.1:3000/`. If you have an authorized host, verify its fingerprint through a trusted source before connecting. A GitHub user can instead try `ssh -T git@github.com` after configuring a key and checking GitHub’s documented host fingerprint.

**Finish check** · Point out DNS output, an HTTP status and header, and the local port. For SSH, identify the host key and the key pair used to authenticate you.

**If you get stuck** · Connection refused usually means nothing is listening on that address and port. A TLS error happens before you get an HTTP response. Keep private keys private.

## Further reading

- Read how clients and servers exchange requests and responses. [MDN overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- Follow a resolver lookup and learn what caching changes. [AWS introduction to DNS](https://aws.amazon.com/route53/what-is-dns/)
- Follow the key, agent, and connection-test sections if you use GitHub. [GitHub SSH guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

## Continue

[06 · Web fundamentals and accessibility](../06-web-fundamentals-and-accessibility/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md), [15 · Cloud deployment](../15-cloud-deployment/README.md)

[All routes and modules](../../ROADMAP.md)
