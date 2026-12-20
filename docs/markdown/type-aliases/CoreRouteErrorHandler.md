[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteErrorHandler

# Type Alias: CoreRouteErrorHandler

> **CoreRouteErrorHandler** = (`error`, `req`, `res`) => `void` \| `Promise`\<`void`\>

Defined in: [src/core-route.ts:113](https://github.com/cmames/CoreRoute/blob/b44a2c0984eb8199ea2c646fa285a178bdb24d27/src/core-route.ts#L113)

Type definition for global error handler functions in CoreRoute.

## Parameters

### error

`unknown`

The thrown or rejected error value.

### req

[`CoreRouteRequest`](../interfaces/CoreRouteRequest.md)

The extended incoming HTTP request object.

### res

[`CoreRouteResponse`](../classes/CoreRouteResponse.md)

The CoreRoute response object.

## Returns

`void` \| `Promise`\<`void`\>
