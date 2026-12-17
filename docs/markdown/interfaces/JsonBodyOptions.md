[**coreroute**](../README.md)

***

[coreroute](../globals.md) / JsonBodyOptions

# Interface: JsonBodyOptions

Defined in: [core-route.ts:151](https://github.com/cmames/CoreRoute/blob/071c57521b2114148f8da9a81c4ab051e7c32332/src/core-route.ts#L151)

Options for configuring the [CoreRoute.parseJson](../classes/CoreRoute.md#parsejson) middleware guard.

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [core-route.ts:156](https://github.com/cmames/CoreRoute/blob/071c57521b2114148f8da9a81c4ab051e7c32332/src/core-route.ts#L156)

Maximum allowed request body size in bytes.
Defaults to 1,048,576 bytes (1 MiB).
