[**coreroute**](../README.md)

***

[coreroute](../globals.md) / RouteGroup

# Interface: RouteGroup

Defined in: [src/core-route.ts:83](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L83)

Interface representing a prefixed route group with shared sequential guards.
Exposed as the callback argument of [CoreRoute.group](../classes/CoreRoute.md#group).

## Methods

### all()

> **all**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:89](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L89)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`

***

### delete()

> **delete**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:87](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L87)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`

***

### get()

> **get**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:84](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L84)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`

***

### group()

> **group**(`prefix`, ...`guardsAndSetup`): `void`

Defined in: [src/core-route.ts:90](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L90)

#### Parameters

##### prefix

`string`

##### guardsAndSetup

...\[`...CoreRouteRequestHandler[]`, (`group`) => `void`\]

#### Returns

`void`

***

### patch()

> **patch**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:88](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L88)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`

***

### post()

> **post**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:86](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L86)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`

***

### put()

> **put**(`routePattern`, ...`callbacks`): `void`

Defined in: [src/core-route.ts:85](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L85)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`
