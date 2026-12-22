[**coreroute**](../README.md)

***

[coreroute](../globals.md) / JsonBodyOptions

# Interface: JsonBodyOptions

Defined in: [src/core-route.ts:125](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L125)

Options for configuring the [CoreRoute.parseJson](../classes/CoreRoute.md#parsejson) middleware guard.

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [src/core-route.ts:130](https://github.com/cmames/CoreRoute/blob/86e111a241da36ce2706dbed00a3d18c2d97c965/src/core-route.ts#L130)

Maximum allowed request body size in bytes.
Defaults to 1,048,576 bytes (1 MiB).
