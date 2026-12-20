[**coreroute**](../README.md)

***

[coreroute](../globals.md) / JsonBodyOptions

# Interface: JsonBodyOptions

Defined in: [src/core-route.ts:124](https://github.com/cmames/CoreRoute/blob/2b09bb594a49d5ea9d39275807004f9bd4b74845/src/core-route.ts#L124)

Options for configuring the [CoreRoute.parseJson](../classes/CoreRoute.md#parsejson) middleware guard.

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [src/core-route.ts:129](https://github.com/cmames/CoreRoute/blob/2b09bb594a49d5ea9d39275807004f9bd4b74845/src/core-route.ts#L129)

Maximum allowed request body size in bytes.
Defaults to 1,048,576 bytes (1 MiB).
