[**coreroute**](../README.md)

***

[coreroute](../globals.md) / JsonBodyOptions

# Interface: JsonBodyOptions

Defined in: [core-route.ts:151](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/core-route.ts#L151)

Options for configuring the [CoreRoute.parseJson](../classes/CoreRoute.md#parsejson) middleware guard.

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [core-route.ts:156](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/core-route.ts#L156)

Maximum allowed request body size in bytes.
Defaults to 1,048,576 bytes (1 MiB).
