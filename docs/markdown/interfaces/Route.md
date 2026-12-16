[**coreroute**](../README.md)

***

[coreroute](../globals.md) / Route

# Interface: Route

Defined in: [core-route.ts:59](https://github.com/cmames/CoreRoute/blob/1e29472b9e93b150cfe5011f301f331991bef626/src/core-route.ts#L59)

Interface defining the structure of a route.
Each route associates a URL pattern with a composed handler function.

## Properties

### handler

> **handler**: [`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)

Defined in: [core-route.ts:81](https://github.com/cmames/CoreRoute/blob/1e29472b9e93b150cfe5011f301f331991bef626/src/core-route.ts#L81)

The composed handler function executed when the route is matched.

***

### paramNames

> **paramNames**: `string`[]

Defined in: [core-route.ts:77](https://github.com/cmames/CoreRoute/blob/1e29472b9e93b150cfe5011f301f331991bef626/src/core-route.ts#L77)

**`Internal`**

An array of parameter names extracted from the `routePattern`.
Example: ['userId'] for the pattern '/api/users/:userId'.

***

### regex

> **regex**: `RegExp`

Defined in: [core-route.ts:71](https://github.com/cmames/CoreRoute/blob/1e29472b9e93b150cfe5011f301f331991bef626/src/core-route.ts#L71)

**`Internal`**

The regular expression generated from the `routePattern`.
Used internally for efficient URL matching.

***

### routePattern

> **routePattern**: `string`

Defined in: [core-route.ts:65](https://github.com/cmames/CoreRoute/blob/1e29472b9e93b150cfe5011f301f331991bef626/src/core-route.ts#L65)

The URL pattern to match for this route.
Can include parameters in the format `:paramName`.
Example: '/api/users/:userId'
