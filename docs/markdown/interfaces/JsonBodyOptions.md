[**coreroute**](../README.md)

***

[coreroute](../globals.md) / JsonBodyOptions

# Interface: JsonBodyOptions

Defined in: [core-route.ts:136](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L136)

Options for configuring the [CoreRoute.parseJson](../classes/CoreRoute.md#parsejson) middleware guard.

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [core-route.ts:141](https://github.com/cmames/CoreRoute/blob/6559e8d3980d09b78897449a3d51f1e97336ddec/src/core-route.ts#L141)

Maximum allowed request body size in bytes.
Defaults to 1,048,576 bytes (1 MiB).
