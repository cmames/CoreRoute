[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteErrorHandler

# Type Alias: CoreRouteErrorHandler

> **CoreRouteErrorHandler** = (`error`, `req`, `res`) => `void` \| `Promise`\<`void`\>

Defined in: [core-route.ts:141](https://github.com/cmames/CoreRoute/blob/071c57521b2114148f8da9a81c4ab051e7c32332/src/core-route.ts#L141)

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

[`CoreRouteResponse`](../classes/CoreRouteResponse.md)

The CoreRoute response object.

## Returns

`void` \| `Promise`\<`void`\>
