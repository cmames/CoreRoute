[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteRequestHandler

# Type Alias: CoreRouteRequestHandler

> **CoreRouteRequestHandler** = (`req`, `res`) => `void` \| `boolean` \| `Promise`\<`void` \| `boolean`\>

Defined in: [src/core-route.ts:101](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L101)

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
