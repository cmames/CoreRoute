[**coreroute**](../README.md)

***

[coreroute](../globals.md) / RouteGroup

# Interface: RouteGroup

Defined in: [core-route.ts:106](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L106)

Interface representing a prefixed route group with shared sequential guards.
Exposed as the callback argument of [CoreRoute.group](../classes/CoreRoute.md#group).

## Methods

### all()

> **all**(`routePattern`, ...`callbacks`): `void`

Defined in: [core-route.ts:112](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L112)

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

Defined in: [core-route.ts:110](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L110)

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

Defined in: [core-route.ts:107](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L107)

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

Defined in: [core-route.ts:113](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L113)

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

Defined in: [core-route.ts:111](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L111)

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

Defined in: [core-route.ts:109](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L109)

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

Defined in: [core-route.ts:108](https://github.com/cmames/CoreRoute/blob/11e31c5afdceb3ee2789add61e882c7439cb6d4b/src/core-route.ts#L108)

#### Parameters

##### routePattern

`string`

##### callbacks

...[`CoreRouteRequestHandler`](../type-aliases/CoreRouteRequestHandler.md)[]

#### Returns

`void`
