[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRoute

# Class: CoreRoute

Defined in: [src/core-route.ts:144](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L144)

## Constructors

### Constructor

> **new CoreRoute**(): `CoreRoute`

Defined in: [src/core-route.ts:161](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L161)

Constructor for the CoreRoute class.<br>
Initializes route storage and server settings.<br>

#### Returns

`CoreRoute`

## Methods

### all()

> **all**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:329](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L329)

Defines one or more sequential handler functions for handling requests for ALL HTTP methods to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the ALL methods request.

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

One or more functions to handle all types of requests to this route.

#### Returns

`void`

#### Example

```ts
coreroute.all('/api/items', (req, res) => {
  // Handle request for any HTTP method to /api/items
});
```

***

### close()

> **close**(`forceCloseConnections?`): `Promise`\<`void`\>

Defined in: [src/core-route.ts:485](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L485)

Closes the server instance gracefully.
Stops accepting new connections, closes active idle connections, and resolves
once the underlying HTTP/HTTPS server has fully closed.

#### Parameters

##### forceCloseConnections?

`boolean` = `false`

If true, immediately closes all active connections (keep-alive included).

#### Returns

`Promise`\<`void`\>

Resolves when the server is closed.

***

### delete()

> **delete**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:299](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L299)

Defines one or more sequential handler functions for handling DELETE requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the DELETE request.

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

One or more functions to handle the DELETE request.

#### Returns

`void`

#### Example

```ts
coreroute.delete('/api/items/:id', (req, res) => {
  // Handle delete item logic
});
```

***

### get()

> **get**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:254](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L254)

Defines one or more sequential handler functions for handling GET requests to a specific route.<br>
Handlers are executed in order. If a guard handler ends the response or returns `false`,
subsequent handlers are skipped.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the GET request (e.g., '/api/users').

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

One or more functions to handle the GET request
                                              (e.g., authentication guards followed by the final controller).

#### Returns

`void`

#### Examples

```ts
// Simple route with a single controller
coreroute.get('/api/users', (req, res) => {
  res.status(200).json({ message: 'User data' });
});
```

```ts
// Protected route using a guard middleware and req.payload
const verifyToken: CoreRouteRequestHandler = (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    res.status(401).json({ error: 'Unauthorized' });
    return false;
  }
  req.payload = { userId: 42, role: 'admin' };
  return true;
};

coreroute.get('/api/profile', verifyToken, (req, res) => {
  res.status(200).json({ profile: req.payload });
});
```

***

### getCors()

> **getCors**(): `object`

Defined in: [src/core-route.ts:184](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L184)

Retrieves the current CORS headers configuration.
<br>
This method allows developers to inspect the current CORS policy.

#### Returns

`object`

An object containing the configured CORS headers.

***

### getServerInstance()

> **getServerInstance**(): [`Server`](https://nodejs.org/api/http.html#class-httpserver)\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `null`

Defined in: [src/core-route.ts:473](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L473)

Retrieves the underlying HTTP or HTTPS server instance.
This is useful for adding advanced features like WebSockets.

#### Returns

[`Server`](https://nodejs.org/api/http.html#class-httpserver)\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `null`

The server instance, or null if the server has not been started.

***

### group()

> **group**(`prefix`, ...`guardsAndSetup`): `void`

Defined in: [src/core-route.ts:349](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L349)

Registers a group of routes sharing a common URL prefix and optional sequential guards.
Groups can be nested; prefixes and guards are automatically inherited in order.

#### Parameters

##### prefix

`string`

The base URL prefix applied to all routes in the group.

##### guardsAndSetup

...\[`...CoreRouteRequestHandler[]`, (`group`) => `void`\]

Optional shared guard handlers followed by the setup callback receiving the group proxy.

#### Returns

`void`

#### Example

```ts
router.group('/api/admin', verifyToken, isAdmin, (admin) => {
  admin.get('/users', listUsers);         // GET /api/admin/users
  admin.delete('/users/:id', deleteUser); // DELETE /api/admin/users/:id
});
```

***

### listen()

> **listen**(`port`, `optionsOrCallback?`, `callback?`): `void`

Defined in: [src/core-route.ts:442](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L442)

Starts the server on the specified port, optionally with HTTPS.<br>
This method can start either an HTTP server or an HTTPS server based on the arguments provided.<br>
<br>
**Overloads:**

1.  `listen(port: number, callback?: () => void): void` - Starts an HTTP server.
2.  `listen(port: number, options?: https.ServerOptions, callback?: () => void): void` - Starts an HTTPS server if `options` are provided, otherwise defaults to HTTP.

#### Parameters

##### port

`number`

The port number on which the server should listen.

##### optionsOrCallback?

`ServerOptions`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| (() => `void`)

Either HTTPS server options or a callback function.
                                                   If it's an object, it's treated as HTTPS options.
                                                   If it's a function, it's treated as the callback for HTTP server start.
                                                   If omitted, no callback is executed after server starts.

##### callback?

() => `void`

An optional callback function to be executed once the server starts listening.
                                This is used only when the second argument is HTTPS options.

#### Returns

`void`

#### Example

```ts
// Start HTTP server with a callback
router.listen(3000, () => {
  console.log('HTTP server listening on port 3000');
});

// Start HTTPS server with options and a callback
const httpsOptions = { ... };
router.listen(443, httpsOptions, () => {
  console.log('HTTPS server listening on port 443');
});

// Start HTTP server without a callback
router.listen(8080);

// Start HTTPS server with options but without a callback
const httpsOptionsNoCallback = { ... };
router.listen(8443, httpsOptionsNoCallback);
```

***

### onError()

> **onError**(`handler`): `this`

Defined in: [src/core-route.ts:523](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L523)

Registers a custom global error handler for uncaught synchronous and asynchronous exceptions
raised within route handlers or guards.

#### Parameters

##### handler

[`CoreRouteErrorHandler`](../type-aliases/CoreRouteErrorHandler.md)

The error handler function receiving `(error, req, res)`.

#### Returns

`this`

The CoreRoute instance for method chaining.

#### Example

```ts
router.onError((err, req, res) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});
```

***

### onNotFound()

> **onNotFound**(`handler`): `this`

Defined in: [src/core-route.ts:540](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L540)

Registers a custom global handler invoked when no route matches the incoming request
and no static file is found.

#### Parameters

##### handler

[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

The 404 handler function receiving `(req, res)`.

#### Returns

`this`

The CoreRoute instance for method chaining.

#### Example

```ts
router.onNotFound((req, res) => {
  res.status(404).json({ error: `Route ${req.url} not found` });
});
```

***

### patch()

> **patch**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:314](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L314)

Defines one or more sequential handler functions for handling PATCH requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the PATCH request.

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

One or more functions to handle the PATCH request.

#### Returns

`void`

#### Example

```ts
coreroute.patch('/api/items/:id', (req, res) => {
  // Handle partial update item logic
});
```

***

### post()

> **post**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:284](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L284)

Defines one or more sequential handler functions for handling POST requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the POST request.

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

One or more functions to handle the POST request.

#### Returns

`void`

#### Example

```ts
coreroute.post('/api/items', (req, res) => {
  // Handle create item logic
});
```

***

### put()

> **put**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:269](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L269)

Defines one or more sequential handler functions for handling PUT requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the PUT request.

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

One or more functions to handle the PUT request.

#### Returns

`void`

#### Example

```ts
coreroute.put('/api/items/:id', (req, res) => {
  res.status(200).json({ message: `Item ${req.params.id} updated` });
});
```

***

### serveStaticFiles()

> **serveStaticFiles**(`folder`): `void`

Defined in: [src/core-route.ts:401](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L401)

Enables serving static files from a specified folder.<br>
When enabled, if a requested path does not match any defined API routes,<br>
the server will attempt to serve a file from the static folder.<br>
<br>

#### Parameters

##### folder

`string`

The path to the folder containing static files (e.g., './public').

#### Returns

`void`

#### Example

```ts
coreroute.serveStaticFiles('./public'); // Serve static files from the 'public' directory
```

***

### setCors()

> **setCors**(`options`): `void`

Defined in: [src/core-route.ts:216](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L216)

Sets a new CORS header configuration.
<br>
This method allows developers to override the default CORS policy for the entire application,
providing fine-grained control over cross-origin requests.

#### Parameters

##### options

\{\[`key`: `string`\]: `string` \| `string`[]; \}

An object containing key-value pairs of CORS headers.

#### Returns

`void`

#### Example

```ts
// To allow requests only from a specific domain
const coreRoute = new CoreRoute();
coreRoute.setCors({
'Access-Control-Allow-Origin': 'https://mon-application.com',
'Access-Control-Allow-Methods': 'GET, POST',
'Access-Control-Allow-Headers': 'Content-Type'
});

// To re-enable the default wildcard policy
coreRoute.setCors({
'Access-Control-Allow-Origin': '*',
'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
'Access-Control-Allow-Headers': 'Content-Type, Authorization'
});
```

***

### parseJson()

> `static` **parseJson**(`options?`): [`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

Defined in: [src/core-route.ts:557](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L557)

Creates a sequential guard handler that reads and parses a JSON request body into `req.body`.
Verifies the `Content-Type` header strictly matches `application/json`, enforces a configurable size limit,
and responds with `413 Payload Too Large` or `400 Bad Request` on invalid input.

#### Parameters

##### options?

[`JsonBodyOptions`](../interfaces/JsonBodyOptions.md) = `{}`

Configuration options for JSON parsing.

#### Returns

[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

A guard handler suitable for route definitions.

#### Example

```ts
router.post('/api/users', CoreRoute.parseJson({ maxBytes: 512 * 1024 }), (req, res) => {
  res.status(201).json({ received: req.body });
});
```
