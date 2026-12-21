[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteRequestHandler

# Type Alias: CoreRouteRequestHandler

> **CoreRouteRequestHandler** = (`req`, `res`) => `void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Defined in: [src/core-route.ts:100](https://github.com/cmames/CoreRoute/blob/c46e0d4dd7416b2146c061db7e494f379c31187b/src/core-route.ts#L100)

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
