**coreroute**

***

# CoreRoute

![NPM Version](https://img.shields.io/npm/v/coreroute)
![GitHub License](https://img.shields.io/github/license/cmames/coreroute)
![GitHub last commit](https://img.shields.io/github/last-commit/cmames/coreroute)

![GitHub top language](https://img.shields.io/github/languages/top/cmames/coreroute)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/cmames/coreroute)
![Socket Badge](https://badge.socket.dev/npm/package/coreroute/latest)

CoreRoute is a zero-dependency HTTP and HTTPS router for Node.js applications. Designed for projects, microservices, and prototypes that need clean routing, sequential route guards, native JSON body parsing, route grouping, and static file serving without the overhead of heavy frameworks.

Written entirely in TypeScript for native ESM, CoreRoute provides an intuitive API for all standard HTTP methods, dynamic URL parameters, automatic query string parsing, chainable responses with MIME detection, global error hooks, CORS configuration, and graceful server shutdown.

## Table of Contents

* [Features](#features)
* [Installation](#installation)
* [Usage](#usage)
  * [TypeScript Example](#typescript-example)
  * [JavaScript Example](#javascript-example)
* [For Developers - Building from Source](#for-developers---building-from-source)
* [Documentation](#documentation)
* [License](#license)
* [Author](#author)

## Features

[back](#table-of-contents)

* **Simplified and Intuitive Routing:**
  * Define routes for all standard HTTP methods: `get`, `post`, `put`, `delete`, `patch`, and `all`.
  * Clean, zero-dependency implementation built directly on Node.js native `http` and `https` modules.

* **Route Grouping (`group`):**
  * Group related routes under a shared URL prefix with normalized slashes (`router.group('/api/admin', verifyToken, (admin) => { ... })`).
  * Apply common sequential guards across all routes in a group, with full support for nested groups.

* **Sequential Route Handlers and Guards:**
  * Pass multiple sequential handler functions to any route (e.g., authentication guards before the final controller).
  * Attach request-scoped data (such as decoded JWT claims) to `req.payload` for downstream handlers.
  * Execution stops automatically if a guard ends the response or returns `false`.

* **Native JSON Body Parsing (`CoreRoute.parseJson`):**
  * Built-in static guard middleware that parses `application/json` request bodies into `req.body`.
  * Enforces a configurable size limit (`maxBytes`, defaulting to 1 MiB) and returns `415 Unsupported Media Type`, `400 Bad Request`, or `413 Payload Too Large` on invalid input.

* **Dynamic Route Parameters and Query Strings:**
  * Define named segments in URL patterns (e.g., `/products/:productId`, `/blog/:category/:postId`) and read them via `req.params`.
  * Access parsed URL query parameters directly via `req.query` (repeated keys are automatically grouped into string arrays).

* **Chainable Response Wrapper (`CoreRouteResponse`):**
  * Express-like response helpers including `res.status()`, `res.set()`, `res.type()`, `res.json()`, `res.send()`, `res.redirect()`, and `res.end()`.
  * Automatic `Content-Type` inference for strings, JSON objects, and binary `Buffer` payloads using magic number detection.

* **Global Hooks (`onError` and `onNotFound`):**
  * Register a custom `router.onError((err, req, res) => ...)` hook for uncaught synchronous and asynchronous exceptions.
  * Register a custom `router.onNotFound((req, res) => ...)` hook for unmatched routes and missing static files.
  * Safe fallback behavior that logs internal exceptions server-side without leaking stack traces or internal details to clients.

* **Hardened Static File Serving and Conditional Caching:**
  * Serve static assets from a local directory with a single call (`router.serveStaticFiles('./public')`).
  * Automatic `index.html` resolution for directories and MIME type mapping.
  * Weak `ETag` and `Last-Modified` header generation with `304 Not Modified` responses when `If-None-Match` or `If-Modified-Since` matches (RFC 9110).
  * Built-in protection against directory traversal attacks (`../`, `%2e%2e/`), null bytes (`%00`), malformed URLs, and hidden dotfiles (such as `.env` or `.htaccess`).

* **Built-in CORS and HTTPS Support:**
  * Sensible default CORS headers customizable globally via `setCors()` and inspectable via `getCors()`.
  * Native HTTPS support by passing `https.ServerOptions` to `listen()`.

* **Graceful Server Shutdown:**
  * Stop accepting new connections and close the server cleanly with `router.close()`.

## Installation

[back](#table-of-contents)

Install CoreRoute using npm:

```bash
npm install coreroute
```

## Usage

[back](#table-of-contents)

Getting started with CoreRoute is simple. Here's a basic example demonstrating how to create a router, define static file serving, handle a basic route, define a dynamic route with parameters, and gracefully close the server.

**Note:** For static file serving to work, you need to create a `public` folder in your project root and place your static files inside it.

### TypeScript Example

[back](#table-of-contents)

```typescript
import { CoreRoute, CoreRouteRequestHandler, RouteGroup } from 'coreroute';

const router = new CoreRoute();

// Serve static files from the 'public' folder
router.serveStaticFiles('./public');

// Global error and 404 hooks
router.onError((err, _req, res) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});

router.onNotFound((req, res) => {
    res.status(404).json({ error: `Route ${req.url} not found` });
});

// Basic route and redirect
router.get('/', (_req, res) => {
    res.status(200).send('Welcome to CoreRoute!');
});

router.get('/old-home', (_req, res) => {
    res.redirect('/', 301);
});

// Dynamic route with URL parameter and query string (e.g., /user/42?fields=email)
router.get('/user/:id', (req, res) => {
    res.status(200).json({
        userId: req.params.id,
        query: req.query
    });
});

// JSON body parsing with a custom size limit
router.post('/api/items', CoreRoute.parseJson({ maxBytes: 512 * 1024 }), (req, res) => {
    res.status(201).json({ received: req.body });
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

// Grouped routes sharing a prefix and guard middleware
router.group('/api/admin', verifyToken, (admin: RouteGroup) => {
    admin.get('/profile', (req, res) => {
        res.status(200).json({ profile: req.payload });
    });

    admin.delete('/items/:id', (req, res) => {
        res.status(200).json({ deleted: req.params.id });
    });
});

// Start the HTTP server on port 3000
router.listen(3000, () => {
    console.log('Server listening on port 3000');
});

// Graceful shutdown example
process.on('SIGINT', () => {
    router.close();
    console.log('Server closed.');
});
```

### JavaScript Example

[back](#table-of-contents)

```javascript
import { CoreRoute } from 'coreroute';

const router = new CoreRoute();

// Serve static files from the 'public' folder
router.serveStaticFiles('./public');

// Global error and 404 hooks
router.onError((err, _req, res) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});

router.onNotFound((req, res) => {
    res.status(404).json({ error: `Route ${req.url} not found` });
});

// Basic route and redirect
router.get('/', (_req, res) => {
    res.status(200).send('Welcome to CoreRoute!');
});

router.get('/old-home', (_req, res) => {
    res.redirect('/', 301);
});

// Dynamic route with URL parameter and query string (e.g., /user/42?fields=email)
router.get('/user/:id', (req, res) => {
    res.status(200).json({
        userId: req.params.id,
        query: req.query
    });
});

// JSON body parsing with a custom size limit
router.post('/api/items', CoreRoute.parseJson({ maxBytes: 512 * 1024 }), (req, res) => {
    res.status(201).json({ received: req.body });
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

// Grouped routes sharing a prefix and guard middleware
router.group('/api/admin', verifyToken, (admin) => {
    admin.get('/profile', (req, res) => {
        res.status(200).json({ profile: req.payload });
    });

    admin.delete('/items/:id', (req, res) => {
        res.status(200).json({ deleted: req.params.id });
    });
});

// Start the HTTP server on port 3000
router.listen(3000, () => {
    console.log('Server listening on port 3000');
});
```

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

5.  **Run the test suite:**

    Executes the Jest test suite in native ESM mode:

    ```bash
    npm run test
    ```

6.  **Generate documentation:**

    Generates the Markdown (`docs/markdown`) and HTML (`docs/html`) API documentation using TypeDoc:

    ```bash
    npm run docs
    ```
    You can also run `npm run doc:md` or `npm run doc:html` individually.

    This will generate the documentation files in the `docs` directory. Make sure you have the `typedoc` and `typedoc-plugin-markdown` dependencies installed (they are listed in `devDependencies` in `package.json`).

You can then modify the source code, **ensuring you run linting and tests after your changes**, rebuild, and test your changes further.  If you intend to contribute back to the project, please follow the contribution guidelines (if any) outlined in the repository.

## Documentation

[back](#table-of-contents)

For detailed API documentation, please refer to the generated documentation in the `docs/markdown/` or `docs/html` folders of this npm package after installation. You can find information about all classes, methods, and types available in CoreRoute within the documentation.

## License

[back](#table-of-contents)

This project is licensed under the [GPL-3.0-or-later License](https://spdx.org/licenses/GPL-3.0-or-later.html) - see the [LICENSE](_media/LICENSE) file for details.

## Author

[back](#table-of-contents)

**Mames Christophe**
