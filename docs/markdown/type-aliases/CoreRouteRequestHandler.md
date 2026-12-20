[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteRequestHandler

# Type Alias: CoreRouteRequestHandler

> **CoreRouteRequestHandler** = (`req`, `res`) => `void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Defined in: [src/core-route.ts:100](https://github.com/cmames/CoreRoute/blob/2b09bb594a49d5ea9d39275807004f9bd4b74845/src/core-route.ts#L100)

Type definition for route handler and guard functions in CoreRoute.

## Parameters

### req

[`CoreRouteRequest`](../interfaces/CoreRouteRequest.md)

The extended incoming HTTP request object.

### res

[`CoreRouteResponse`](../classes/CoreRouteResponse.md)

The CoreRoute response object.

## Returns

`void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Returns `false` to stop the handler chain,
         `true` or `void` to continue execution, or a Promise resolving to these values.
