[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteResponse

# Class: CoreRouteResponse

Defined in: [core-route-response.ts:9](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L9)

A wrapper class for http.ServerResponse to provide a more convenient and chainable API.
This class encapsulates the standard Node.js response object, exposing a simplified
set of methods similar to Express.

## Constructors

### Constructor

> **new CoreRouteResponse**(`res`): `CoreRouteResponse`

Defined in: [core-route-response.ts:30](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L30)

#### Parameters

##### res

`ServerResponse`

#### Returns

`CoreRouteResponse`

## Accessors

### headersSent

#### Get Signature

> **get** **headersSent**(): `boolean`

Defined in: [core-route-response.ts:18](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L18)

Indicates whether the response headers have been sent.
This property is read-only.

##### Returns

`boolean`

True if headers have been sent, otherwise false.

***

### writableEnded

#### Get Signature

> **get** **writableEnded**(): `boolean`

Defined in: [core-route-response.ts:26](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L26)

Indicates whether the response stream has been ended.

##### Returns

`boolean`

True if the response has ended, otherwise false.

## Methods

### end()

> **end**(): `void`

Defined in: [core-route-response.ts:138](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L138)

Ends the response process without sending any data.

#### Returns

`void`

***

### json()

> **json**\<`T`\>(`data`): `void`

Defined in: [core-route-response.ts:82](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L82)

Sends a JSON response. Automatically sets the Content-Type header to 'application/json'
if it has not already been set.

#### Type Parameters

##### T

`T`

#### Parameters

##### data

`T`

The data object to be sent as a JSON response.

#### Returns

`void`

***

### redirect()

> **redirect**(`url`, `statusCode?`): `void`

Defined in: [core-route-response.ts:154](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L154)

Redirects the client to the specified URL with an HTTP redirect status code.
Defaults to `302 Found`.

#### Parameters

##### url

`string`

The target URL or relative path for the `Location` header.

##### statusCode?

`number` = `302`

The HTTP redirect status code (e.g., 301, 302, 303, 307, 308).

#### Returns

`void`

***

### send()

> **send**(`data`): `void`

Defined in: [core-route-response.ts:100](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L100)

Sends a generic response with a flexible data type.
Determines the appropriate 'Content-Type' header based on the data type
(and magic number for buffers) only if no Content-Type header is already set.

#### Parameters

##### data

`string` \| `object` \| `Buffer`\<`ArrayBufferLike`\>

The data to be sent. Can be a string, Buffer, or an object.

#### Returns

`void`

***

### set()

> **set**(`field`, `value?`): `this`

Defined in: [core-route-response.ts:52](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L52)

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

Defined in: [core-route-response.ts:39](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L39)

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

Defined in: [core-route-response.ts:68](https://github.com/cmames/CoreRoute/blob/94343e5228dc640678a9047adea2282db9389af3/src/core-route-response.ts#L68)

Sets the Content-Type HTTP header using a file extension.

#### Parameters

##### type

`string`

The file extension (e.g., 'json', 'html').

#### Returns

`this`

The instance of the response object for method chaining.
