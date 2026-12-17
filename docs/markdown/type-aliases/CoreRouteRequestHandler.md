[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteRequestHandler

# Type Alias: CoreRouteRequestHandler

> **CoreRouteRequestHandler** = (`req`, `res`) => `void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Defined in: [core-route.ts:112](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L112)

Type definition for route handler and guard functions in CoreRoute.
A CoreRouteRequestHandler processes incoming HTTP requests either as a guard/middleware
or as the final route controller sending back a response.

## Parameters

### req

`http.IncomingMessage`

The incoming HTTP request object.

### res

`CoreRouteResponse`

The CoreRoute response object.

## Returns

`void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Returns `false` to stop the handler chain
         (for example, when a guard rejects a request), `true` or `void` to continue execution
         to the next handler, or a Promise resolving to these values.
