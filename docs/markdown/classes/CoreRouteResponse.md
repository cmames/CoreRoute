[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteResponse

# Class: CoreRouteResponse

Defined in: [src/core-route-response.ts:9](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L9)

A wrapper class for http.ServerResponse to provide a more convenient and chainable API.
This class encapsulates the standard Node.js response object, exposing a simplified
set of methods similar to Express.

## Constructors

### Constructor

> **new CoreRouteResponse**(`res`): `CoreRouteResponse`

Defined in: [src/core-route-response.ts:30](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L30)

#### Parameters

##### res

`ServerResponse`

#### Returns

`CoreRouteResponse`

## Accessors

### headersSent

#### Get Signature

> **get** **headersSent**(): `boolean`

Defined in: [src/core-route-response.ts:18](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L18)

Indicates whether the response headers have been sent.
This property is read-only.

##### Returns

`boolean`

True if headers have been sent, otherwise false.

***

### writableEnded

#### Get Signature

> **get** **writableEnded**(): `boolean`

Defined in: [src/core-route-response.ts:26](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L26)

Indicates whether the response stream has been ended.

##### Returns

`boolean`

True if the response has ended, otherwise false.

## Methods

### end()

> **end**(): `void`

Defined in: [src/core-route-response.ts:153](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L153)

Ends the response process without sending any data.

#### Returns

`void`

***

### json()

> **json**\<`T`\>(`data`, `replacer?`, `space?`): `void`

Defined in: [src/core-route-response.ts:89](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L89)

Sends a JSON response. Automatically sets the Content-Type header to 'application/json'
if it has not already been set. Serializes the payload before writing headers so that
serialization errors can still be handled cleanly as a 500 response.

#### Type Parameters

##### T

`T`

#### Parameters

##### data

`T`

The data object to be sent as a JSON response.

##### replacer?

(`this`, `key`, `value`) => `unknown`

Optional JSON.stringify replacer.

##### space?

`string` \| `number`

Optional indentation for pretty-printing.

#### Returns

`void`

***

### onFinish()

> **onFinish**(`callback`): `this`

Defined in: [src/core-route-response.ts:193](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L193)

Registers a one-time listener invoked when the response has been completely sent to the client.
Useful for safely destroying an incoming request stream after sending an error response (e.g., 413).

#### Parameters

##### callback

() => `void`

Function to execute once the response finishes flushing.

#### Returns

`this`

The instance of the response object for method chaining.

***

### redirect()

> **redirect**(`url`, `statusCode?`): `void`

Defined in: [src/core-route-response.ts:172](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L172)

Redirects the client to the specified URL with an HTTP redirect status code.
Uses the explicitly passed status code, or a previously set status via `res.status()`,
or defaults to `302 Found`.
Rejects URLs containing control characters (such as CR/LF) to prevent header injection.
Note: when redirecting based on user input, validate the target against an allowlist
or restrict it to relative paths starting with a single `/` to prevent open redirects.

#### Parameters

##### url

`string`

The target URL or relative path for the `Location` header.

##### statusCode?

`number`

The HTTP redirect status code (e.g., 301, 302, 303, 307, 308).

#### Returns

`void`

***

### send()

> **send**(`data`): `void`

Defined in: [src/core-route-response.ts:113](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L113)

Sends a generic response with a flexible data type.

#### Parameters

##### data

`string` \| `object` \| `Buffer`\<`ArrayBufferLike`\>

The data to be sent.

#### Returns

`void`

***

### set()

> **set**(`field`, `value?`): `this`

Defined in: [src/core-route-response.ts:53](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L53)

Sets a single response header or multiple headers.

#### Parameters

##### field

`string` \| `OutgoingHttpHeaders`

The header field name or an object of header fields.

##### value?

`string` \| `string`[]

The header field value.

#### Returns

`this`

The instance of the response object for method chaining.

***

### status()

> **status**(`code`): `this`

Defined in: [src/core-route-response.ts:39](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L39)

Sets the HTTP status code for the response.

#### Parameters

##### code

`number`

The HTTP status code.

#### Returns

`this`

The instance of the response object for method chaining.

***

### type()

> **type**(`type`): `this`

Defined in: [src/core-route-response.ts:72](https://github.com/cmames/CoreRoute/blob/57eb5046a678cbe85e02e6d469cd1591c32e5d6b/src/core-route-response.ts#L72)

Sets the Content-Type HTTP header using a file extension.

#### Parameters

##### type

`string`

The file extension (e.g., 'json', 'html').

#### Returns

`this`

The instance of the response object for method chaining.
