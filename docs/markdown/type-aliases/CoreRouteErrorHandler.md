[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteErrorHandler

# Type Alias: CoreRouteErrorHandler

> **CoreRouteErrorHandler** = (`error`, `req`, `res`) => `void` \| `Promise`\<`void`\>

Defined in: [src/core-route.ts:114](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L114)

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
