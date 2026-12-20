[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteErrorHandler

# Type Alias: CoreRouteErrorHandler

> **CoreRouteErrorHandler** = (`error`, `req`, `res`) => `void` \| `Promise`\<`void`\>

Defined in: [src/core-route.ts:113](https://github.com/cmames/CoreRoute/blob/2b09bb594a49d5ea9d39275807004f9bd4b74845/src/core-route.ts#L113)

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
