[**coreroute**](../README.md)

***

[coreroute](../globals.md) / JsonBodyOptions

# Interface: JsonBodyOptions

Defined in: [src/core-route.ts:124](https://github.com/cmames/CoreRoute/blob/700a140376d25ec8371a9d666d24e8c8295a1580/src/core-route.ts#L124)

Options for configuring the [CoreRoute.parseJson](../classes/CoreRoute.md#parsejson) middleware guard.

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [src/core-route.ts:129](https://github.com/cmames/CoreRoute/blob/700a140376d25ec8371a9d666d24e8c8295a1580/src/core-route.ts#L129)

Maximum allowed request body size in bytes.
Defaults to 1,048,576 bytes (1 MiB).
