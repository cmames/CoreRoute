[**coreroute**](../README.md)

***

[coreroute](../globals.md) / Route

# Interface: Route

Defined in: [core-route.ts:76](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L76)

Interface defining the structure of a route.
Each route associates a URL pattern with a composed handler function.

## Properties

### handler

> **handler**: [`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

Defined in: [core-route.ts:98](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L98)

The composed handler function executed when the route is matched.

***

### paramNames

> **paramNames**: `string`[]

Defined in: [core-route.ts:94](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L94)

**`Internal`**

An array of parameter names extracted from the `routePattern`.
Example: ['userId'] for the pattern '/api/users/:userId'.

***

### regex

> **regex**: `RegExp`

Defined in: [core-route.ts:88](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L88)

**`Internal`**

The regular expression generated from the `routePattern`.
Used internally for efficient URL matching.

***

### routePattern

> **routePattern**: `string`

Defined in: [core-route.ts:82](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L82)

The URL pattern to match for this route.
Can include parameters in the format `:paramName`.
Example: '/api/users/:userId'
