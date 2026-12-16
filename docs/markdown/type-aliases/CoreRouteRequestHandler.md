[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteRequestHandler

# Type Alias: CoreRouteRequestHandler

> **CoreRouteRequestHandler** = (`req`, `res`) => `void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Defined in: [core-route.ts:95](https://github.com/cmames/CoreRoute/blob/bcbbb275714afbf62ac5922e8aa11aaa016d3da5/src/core-route.ts#L95)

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
