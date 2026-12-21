[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteErrorHandler

# Type Alias: CoreRouteErrorHandler

> **CoreRouteErrorHandler** = (`error`, `req`, `res`) => `void` \| `Promise`\<`void`\>

Defined in: [src/core-route.ts:113](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route.ts#L113)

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
