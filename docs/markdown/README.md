**coreroute**

***

# CoreRoute

![NPM Version](https://img.shields.io/npm/v/coreroute)
![GitHub License](https://img.shields.io/github/license/cmames/coreroute)
![GitHub last commit](https://img.shields.io/github/last-commit/cmames/coreroute)

![CI Status](https://github.com/cmames/CoreRoute/actions/workflows/ci-schedule.yml/badge.svg)
![Socket Badge](https://badge.socket.dev/npm/package/coreroute/latest)

![GitHub top language](https://img.shields.io/github/languages/top/cmames/coreroute)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/cmames/coreroute)

CoreRoute is a zero-dependency HTTP and HTTPS router for Node.js applications. Designed for projects, microservices, and prototypes that need clean routing, sequential route guards, and static file serving without the overhead of heavy frameworks.

CoreRoute has zero third-party dependencies and relies exclusively on Node.js built-in modules (`http`, `https`, `fs`, `path` and `pipeline`). Automated security scanner warnings (such as Socket.dev alerts for network or filesystem access) reflect the use of these native modules required for routing and static file serving.

Written entirely in TypeScript for native ESM, CoreRoute provides an intuitive API for all standard HTTP methods, dynamic URL parameters, chainable responses with automatic MIME detection, CORS configuration, and graceful server shutdown.

## Table of Contents

* [Features](#features)
* [Installation](#installation)
* [Usage](#usage)
  * [TypeScript Example](#typescript-example)
  * [JavaScript Example](#javascript-example)
* [Examples](#examples)
* [For Developers - Building from Source](#for-developers---building-from-source)
* [Documentation](#documentation)
* [Maintenance](#maintenance)
* [License](#license)
* [Author](#author)

## Features

[back](#table-of-contents)

* **Simplified and Intuitive Routing:**
  * Define routes for all standard HTTP methods: `get`, `post`, `put`, `delete`, `patch`, and `all`.
  * Clean, zero-dependency implementation built directly on Node.js native `http` and `https` modules.
---
* **Sequential Route Handlers and Guards:**
  * Pass multiple sequential handler functions to any route (e.g., authentication guards before the final controller).
  * Attach request-scoped data (such as decoded JWT claims) to `req.payload` for downstream handlers.
  * Execution stops automatically if a guard ends the response or returns `false`.
---
* **Dynamic Route Parameters and Query Strings:**
  * Define named segments in URL patterns (e.g., `/products/:productId`, `/blog/:category/:postId`) and read them via `req.params`.
  * Access parsed URL query parameters directly via `req.query` (repeated keys are automatically grouped into string arrays).
  * `req.params` and `req.query` are created with `Object.create(null)` to prevent prototype pollution. Use `Object.hasOwn(req.query, 'key')` instead of `req.query.hasOwnProperty('key')`.
---
* **Chainable Response Wrapper (`CoreRouteResponse`):**
  * Express-like response helpers including `res.status()`, `res.set()`, `res.type()`, `res.json()`, `res.send()`, `res.redirect()`, `res.onFinish()` and `res.end()`.
  * Automatic `Content-Type` inference for strings, JSON objects, and binary `Buffer` payloads using magic number detection.
---
* **Hardened Static File Serving and Request Handling:**
  * Serve static assets from a local directory with a single call (`router.serveStaticFiles('./public')`).
  * Automatic `index.html` resolution for directories, MIME type mapping, and HTTP `Range` request support (`206 Partial Content`, `416 Range Not Satisfiable`) for progressive media streaming.
  * Default `X-Content-Type-Options: nosniff` header set on static files, error responses, `res.json()`, and `res.send()` to prevent MIME sniffing.
  * Built-in protection against directory traversal attacks (`../`), symlink escapes (`fs.realpath()`), null bytes, malformed URLs, and hidden dotfiles (such as `.env` or `.htaccess`).
  * Safe error handling that logs internal exceptions server-side without leaking stack traces or internal details to clients.
  * Built-in JSON body parser (`CoreRoute.parseJson({ maxBytes })`) with strict MIME-type validation (`415` expecting `application/json`), early `Content-Length` rejection, and graceful stream termination via `res.onFinish()` after the `413` response flushes (default: 1 MiB).
  * Default server timeouts (`headersTimeout`: 10s, `requestTimeout`: 30s, `keepAliveTimeout`: 5s) configured in `listen()` to mitigate Slowloris attacks (customizable via `getServerInstance()`).
  * Static files are served exclusively for `GET` and `HEAD` requests (other methods receive `405 Method Not Allowed` with `Allow: GET, HEAD`).
  * Rejects protocol-relative URLs starting with `//` (`400 Bad Request`) to prevent reverse-proxy path bypasses.

---
* **Built-in CORS and HTTPS Support:**
  * Sensible default CORS headers customizable globally via `setCors()` and inspectable via `getCors()`. When `Access-Control-Allow-Origin` is set to an array of origins, CoreRoute echoes back only the matching `Origin` header and adds `Vary: Origin`.
  * Native HTTPS support by passing `https.ServerOptions` to `listen()`.

---
* **Graceful Server Shutdown:**
  * Stop accepting new connections and close the server cleanly with `await router.close()` (pass `true` to forcefully close active keep-alive connections via `closeAllConnections()`).

## Installation

[back](#table-of-contents)

Install CoreRoute using npm:

```bash
npm install coreroute
```

## Usage

[back](#table-of-contents)

Getting started with CoreRoute is simple. Here's a basic example demonstrating how to create a router, define static file serving, handle a basic route, define a dynamic route with parameters, and gracefully close the server.

**Note:** For static file serving to work, you need to create a 'public' folder in your project root and place your static files inside it.

### TypeScript Example

```typescript
import { CoreRoute, CoreRouteRequestHandler } from 'coreroute';

const router = new CoreRoute();

// Serve static files from the 'public' folder
router.serveStaticFiles('./public');

// Basic route
router.get('/', (req, res) => {
    res.status(200).send('Welcome to CoreRoute!');
});

// Dynamic route with URL parameter and query string (e.g., /user/42?fields=email)
router.get('/user/:id', (req, res) => {
    res.status(200).json({
        userId: req.params.id,
        query: req.query
    });
});

// Guard middleware attaching data to req.payload
const verifyToken: CoreRouteRequestHandler = (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({ error: 'Unauthorized' });
        return false; // Stops the handler chain
    }

    req.payload = { userId: 42, role: 'admin' };
    return true; // Continues to the next handler
};

// Protected route using sequential handlers
router.get('/profile', verifyToken, (req, res) => {
    res.status(200).json({ profile: req.payload });
});

// Start the HTTP server on port 3000
router.listen(3000, () => {
    console.log('Server listening on port 3000');
});

// Graceful shutdown example
process.on('SIGINT', async () => {
    await router.close();
    console.log('Server closed.');
});
```

### JavaScript Example
```javascript
import { CoreRoute } from 'coreroute';

const router = new CoreRoute();

// Serve static files from the 'public' folder
router.serveStaticFiles('./public');

// Basic route
router.get('/', (req, res) => {
    res.status(200).send('Welcome to CoreRoute!');
});

// Dynamic route with URL parameter and query string (e.g., /user/42?fields=email)
router.get('/user/:id', (req, res) => {
    res.status(200).json({
        userId: req.params.id,
        query: req.query
    });
});

// Guard middleware
const verifyToken = (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({ error: 'Unauthorized' });
        return false;
    }

    req.payload = { userId: 42, role: 'admin' };
    return true;
};

// Protected route using sequential handlers
router.get('/profile', verifyToken, (req, res) => {
    res.status(200).json({ profile: req.payload });
});

// Start the HTTP server on port 3000
router.listen(3000, () => {
    console.log('Server listening on port 3000');
});
```

## Examples

[back](#table-of-contents)

Ready-to-run examples are available in the [`examples/`](https://github.com/cmames/CoreRoute/tree/main/examples) directory. Each example includes a minimal interactive web page to send requests and inspect responses directly in your browser.

* **[01 — Simple REST API](https://github.com/cmames/CoreRoute/tree/main/examples/01-simple-api):** In-memory CRUD API using `GET`, `POST`, `DELETE`, `CoreRoute.parseJson()`, dynamic route parameters (`req.params`), and global `onError`/`onNotFound` hooks.
* **[02 — Static Files, Caching & Redirects](https://github.com/cmames/CoreRoute/tree/main/examples/02-static-cache):** Static asset serving with conditional caching (`ETag`, `Last-Modified`, `304 Not Modified`), `301` redirect handling, and dotfile blocking (`403`).
* **[03 — Zero-Dependency Auth with `node:crypto`](https://github.com/cmames/CoreRoute/tree/main/examples/03-auth-crypto):** HMAC-SHA256 token signing and constant-time verification (`crypto.timingSafeEqual`) using only Node.js built-in modules.
* **[04 — JWT Auth & Admin Route Group](https://github.com/cmames/CoreRoute/tree/main/examples/04-auth-jwt-group):** Standard JWT authentication with `jsonwebtoken`, chained sequential guards (`requireJwt`, `requireAdmin`), and `router.group('/api/admin', ...)`.

To run any example:

```bash
cd examples/01-simple-api
npm install
npm start # or node server.js
```
Then open `http://localhost:3000` in your browser.

## For Developers - Building from Source

[back](#table-of-contents)

**Warning: These instructions are primarily for developers who wish to contribute to CoreRoute or modify the library's source code. If you simply want to use CoreRoute in your project, please refer to the [Installation](#installation) section above to install the published package from npm.**

If you are a developer and want to build CoreRoute from source, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/cmames/CoreRoute.git
    cd coreroute
    ```

2.  **Install dependencies:**

    Make sure you have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed. Then, install the project dependencies by running:

    ```bash
    npm install
    ```

3.  **Lint the code with ESLint (before build):**

    CoreRoute includes ESLint for code linting and maintaining code quality. **Before building, it's recommended to run ESLint to catch and fix any linting issues.** You can run the linting script using:

    ```bash
    npm run lint
    ```
    This command will execute ESLint with the project's configuration.  **The build process also includes linting, ensuring that only code passing ESLint checks is built.**

4.  **Build the TypeScript code:**

    Once you have passed the linting, you can compile the TypeScript source code into JavaScript. Run the build script defined in `package.json`:

    ```bash
    npm run build
    ```

    This command will typically use the TypeScript compiler (`tsc`) to generate the JavaScript files in the `dist` directory.  **Note that the build script typically includes a linting step before compilation.**

5.  **Generate documentation (optional):**

    To generate the API documentation in Markdown format, you can use the `docs` script:

    ```bash
    npm run docs
    ```
    This will generate the documentation files in the `docs` directory. Make sure you have the `typedoc` and `typedoc-plugin-markdown` dependencies installed (they are listed in `devDependencies` in `package.json`).

You can then modify the source code, **ensuring you run linting and tests after your changes**, rebuild, and test your changes further.  If you intend to contribute back to the project, please follow the contribution guidelines (if any) outlined in the repository.

## Documentation

[back](#table-of-contents)

For detailed API documentation, please refer to the generated documentation in the [**docs**](https://github.com/cmames/CoreRoute/blob/main/docs/markdown/globals.md) folders on Github or [**html**](https://cmames.github.io/CoreRoute/html/index.html). You can find information about all classes, methods, and types available in CoreRoute within the documentation.

## Maintenance

[back](#table-of-contents)

CoreRoute is intentionally minimal and zero-dependency. Infrequent commits reflect stability rather than abandonment: compatibility with Node.js LTS releases and `devDependencies` updates are checked automatically via CI, and issues or pull requests are actively reviewed.

## License

[back](#table-of-contents)

This project is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) - see the [LICENSE](_media/LICENSE) and [NOTICE](_media/NOTICE) files for details.

## Author

**Mames Christophe**
