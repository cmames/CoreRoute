[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteErrorHandler

# Type Alias: CoreRouteErrorHandler

> **CoreRouteErrorHandler** = (`error`, `req`, `res`) => `void` \| `Promise`\<`void`\>

Defined in: [core-route.ts:126](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L126)

Type definition for global error handler functions in CoreRoute.
Invoked when a synchronous or asynchronous exception occurs inside a route handler or guard.

## Parameters

### error

`unknown`

The thrown or rejected error value.

### req

`http.IncomingMessage`

The incoming HTTP request object.

### res

`CoreRouteResponse`

The CoreRoute response object.

## Returns

`void` \| `Promise`\<`void`\>
