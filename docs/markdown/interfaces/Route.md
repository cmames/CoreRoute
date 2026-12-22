[**coreroute**](../README.md)

***

[coreroute](../globals.md) / Route

# Interface: Route

Defined in: [src/core-route.ts:53](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L53)

Interface defining the structure of a route.
Each route associates a URL pattern with a composed handler function.

## Properties

### handler

> **handler**: [`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

Defined in: [src/core-route.ts:75](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L75)

The composed handler function executed when the route is matched.

***

### paramNames

> **paramNames**: `string`[]

Defined in: [src/core-route.ts:71](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L71)

**`Internal`**

An array of parameter names extracted from the `routePattern`.
Example: ['userId'] for the pattern '/api/users/:userId'.

***

### regex

> **regex**: `RegExp`

Defined in: [src/core-route.ts:65](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L65)

**`Internal`**

The regular expression generated from the `routePattern`.
Used internally for efficient URL matching.

***

### routePattern

> **routePattern**: `string`

Defined in: [src/core-route.ts:59](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L59)

The URL pattern to match for this route.
Can include parameters in the format `:paramName`.
Example: '/api/users/:userId'
