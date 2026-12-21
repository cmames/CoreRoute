[**coreroute**](../README.md)

***

[coreroute](../globals.md) / Route

# Interface: Route

Defined in: [src/core-route.ts:52](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route.ts#L52)

Interface defining the structure of a route.
Each route associates a URL pattern with a composed handler function.

## Properties

### handler

> **handler**: [`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

Defined in: [src/core-route.ts:74](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route.ts#L74)

The composed handler function executed when the route is matched.

***

### paramNames

> **paramNames**: `string`[]

Defined in: [src/core-route.ts:70](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route.ts#L70)

**`Internal`**

An array of parameter names extracted from the `routePattern`.
Example: ['userId'] for the pattern '/api/users/:userId'.

***

### regex

> **regex**: `RegExp`

Defined in: [src/core-route.ts:64](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route.ts#L64)

**`Internal`**

The regular expression generated from the `routePattern`.
Used internally for efficient URL matching.

***

### routePattern

> **routePattern**: `string`

Defined in: [src/core-route.ts:58](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route.ts#L58)

The URL pattern to match for this route.
Can include parameters in the format `:paramName`.
Example: '/api/users/:userId'
