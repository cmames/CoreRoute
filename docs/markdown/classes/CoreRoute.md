[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRoute

# Class: CoreRoute

Defined in: [core-route.ts:112](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L112)

## Constructors

### Constructor

> **new CoreRoute**(): `CoreRoute`

Defined in: [core-route.ts:132](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L132)

Constructor for the CoreRoute class.<br>
Initializes route storage and server settings.<br>

#### Returns

`CoreRoute`

## Methods

### all()

> **all**(`routePattern`, ...`callback`): `void`

Defined in: [core-route.ts:320](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L320)

Defines one or more sequential handler functions for handling requests for ALL HTTP methods to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the ALL methods request.

##### callback

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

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

> **close**(): `void`

Defined in: [core-route.ts:432](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L432)

Closes the server instance gracefully.
This method stops the server from accepting new connections and
closes all active connections. It is useful for shutting down the server programmatically,
for example during testing or when the application needs to exit.

#### Returns

`void`

#### Example

```typescript
coreRoute.close(); // Stop the server
```

***

### delete()

> **delete**(`routePattern`, ...`callback`): `void`

Defined in: [core-route.ts:278](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L278)

Defines one or more sequential handler functions for handling DELETE requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the DELETE request.

##### callback

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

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

Defined in: [core-route.ts:215](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L215)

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

Defined in: [core-route.ts:153](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L153)

Retrieves the current CORS headers configuration.
<br>
This method allows developers to inspect the current CORS policy.

#### Returns

`object`

An object containing the configured CORS headers.

***

### getServerInstance()

> **getServerInstance**(): `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `null`

Defined in: [core-route.ts:417](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L417)

Retrieves the underlying HTTP or HTTPS server instance.
This is useful for adding advanced features like WebSockets.

#### Returns

`Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\> \| `null`

The server instance, or null if the server has not been started.

***

### listen()

> **listen**(`port`, `optionsOrCallback?`, `callback?`): `void`

Defined in: [core-route.ts:380](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L380)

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

```typescript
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

### patch()

> **patch**(`routePattern`, ...`callback`): `void`

Defined in: [core-route.ts:299](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L299)

Defines one or more sequential handler functions for handling PATCH requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the PATCH request.

##### callback

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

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

> **post**(`routePattern`, ...`callback`): `void`

Defined in: [core-route.ts:257](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L257)

Defines one or more sequential handler functions for handling POST requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the POST request.

##### callback

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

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

> **put**(`routePattern`, ...`callback`): `void`

Defined in: [core-route.ts:236](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L236)

Defines one or more sequential handler functions for handling PUT requests to a specific route.<br>
Supports multiple sequential guards and controllers; see [CoreRoute.get](#get) for multi-handler usage examples.<br>
<br>

#### Parameters

##### routePattern

`string`

The path for the PUT request.

##### callback

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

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

Defined in: [core-route.ts:337](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L337)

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

Defined in: [core-route.ts:181](https://github.com/cmames/CoreRoute/blob/703ceddc51b2359450a69429d7c65207787542c8/src/core-route.ts#L181)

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
